import { User } from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

//REGISTRO
export async function registerUser(req, res) {
  try {
    const { name, last_name, gender, birthdate, username, password, email } =
      req.body;

    //validación de campos vacíos
    if (
      !name ||
      !last_name ||
      !username ||
      !email ||
      !password ||
      !gender ||
      !birthdate
    ) {
      return res
        .status(400)
        .json({ error: "Por favor rellene todos los campos" });
    }

    //validación de usuario y correos únicos
    //usuario
    const UserExists = await User.findOne({ where: { username } });

    if (UserExists) {
      return res
        .status(409)
        .json({ error: "El nombre usuario ingresado ya está registrado" });
    }

    //correo
    const EmailExists = await User.findOne({ where: { email } });

    if (EmailExists) {
      return res
        .status(409)
        .json({ error: "El correo ingresado ya está registrado" });
    }

    //hashear la contraseña
    const password_hash = await bcrypt.hash(password, 10);

    //generar código de autenticación por correo
    const rawCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashCode = await bcrypt.hash(rawCode, 10);

    //Cuenta creada
    const newUser = await User.create({
      name,
      last_name,
      username,
      email,
      password_hash,
      gender,
      birthdate,
      verification_code: hashCode,
      is_verified: false,
    });

    //Enviar código al correo electrónico
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Gonzalo's Restaurant" <${process.env.GMAIL_EMAIL}>`,
      to: email,
      subject: "Verificación de cuenta",
      text: `¡Hola ${name}! Tu código de verificación es: ${rawCode}`,
    });

    //Generar Token JWT
    const token = jwt.sign({ id: newUser.id }, process.env.SECRET, {
      expiresIn: "1d",
    });

    return res.status(201).json({
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      token,
      message: "Usuario registrado",
    });
  } catch (error) {
    console.log("Se produjo un error: " + error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

//Login
export async function loginUser(req, res) {
  try {
    const { username, password } = req.body;

    //validar los campos
    if (!username || !password) {
      return res.status(400).json({
        error: "Por favor rellene todos los campos",
      });
    }

    //verificar usuario
    const userValidation = await User.findOne({ where: { username } });

    if (!userValidation) {
      return res.status(401).json({
        error: "Error. Credenciales incorrectas.",
      });
    }

    //verificar contraseña
    const passValidation = await bcrypt.compare(
      password,
      userValidation.password_hash
    );

    if (!passValidation) {
      return res.status(401).json({
        error: "Error. Credenciales incorrectas.",
      });
    }

    const token = jwt.sign({ id: userValidation.id }, process.env.SECRET, {
      expiresIn: "1d",
    });

    return res.status(200).json({
      id: userValidation.id,
      username: userValidation.username,
      email: userValidation.email,
      is_verified: userValidation.is_verified,
      token,
      message: "Login exitoso...",
    });
    
  } catch (error) {
    console.log("Se produjo un error: " + error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function verifyAccount(req, res) {
  try {
    const { code } = req.body;
    const user_id = req.user.id;
    const user = await User.findByPk(user_id);

    if (!user) {
      return res.status(404).json({ error: "Error, usuario no encontrado" });
    }

    if (!code) {
      return res.status(400).json({ error: "Error, código vacío" });
    }

    const isMatch = await bcrypt.compare(code, user.verification_code);

    if (!isMatch) {
      return res.status(400).json({ error: "El código no es correcto" });
    }

    user.is_verified = true;
    user.verification_code = null;

    await user.save();

    return res.status(200).json({ message: "Cuenta verificada" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}
