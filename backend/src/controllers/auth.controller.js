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
      html: `
    <div style="background-color:#fff8f2; font-family:Arial, sans-serif; padding:30px; border-radius:10px; color:#5c3d1c;">
      <h2 style="color:#e89b4c;">¡Hola ${name}!</h2>
      <p>Gracias por registrarte en <strong>Gonzalo's Restaurant</strong>. Para completar tu registro, necesitas verificar tu cuenta usando el siguiente código:</p>
      <div style="font-size:28px; font-weight:bold; background-color:#ffe2c5; color:#cc5900; padding:15px; text-align:center; border-radius:8px; margin:20px 0;">
        ${rawCode}
      </div>
      <p>Si no solicitaste esta verificación, puedes ignorar este mensaje.</p>
      <hr style="border:none; border-top:1px solid #f2c297; margin:30px 0;" />
      <p style="font-size:14px; color:#7b4f24;">Bienvenido a la familia 🍽️,<br/>El equipo de Gonzalo's Restaurant</p>
    </div>
  `,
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

    console.log("Sesión iniciada");

    return res.status(200).json({
      id: userValidation.id,
      username: userValidation.username,
      email: userValidation.email,
      is_verified: userValidation.is_verified,
      token,
      message: "Login exitoso...",
    });
  } catch (error) {
    console.error("Se produjo un error: " + error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function verifyAccount(req, res) {
  try {
    const { code } = req.body;
    const user_id = req.user.id;
    const user = await User.findByPk(user_id);

    console.log("Código recibido:", code);
    console.log("Código guardado:", user.verification_code);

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

export async function requestPasswordReset(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res
        .status(400)
        .json({ error: "Falta rellenar el campo de email" });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const rawResetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedResetCode = await bcrypt.hash(rawResetCode, 10);

    user.password_reset_code = hashedResetCode;
    await user.save();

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
      subject: "Restablecimiento de contraseña",
      html: `
    <div style="background-color:#fff7f0; font-family:Arial, sans-serif; padding:30px; border-radius:10px; color:#4a2e0d;">
      <h2 style="color:#e89b4c;">Hola ${user.name},</h2>
      <p>Recibimos una solicitud para restablecer tu contraseña en <strong>Gonzalo's Restaurant</strong>.</p>
      <p>Tu código de recuperación es:</p>
      <div style="font-size:28px; font-weight:bold; background-color:#ffe1c2; color:#cc5900; padding:15px; text-align:center; border-radius:8px; margin:20px 0;">
        ${rawResetCode}
      </div>
      <p>Si no solicitaste este cambio, puedes ignorar este mensaje.</p>
      <hr style="border:none; border-top:1px solid #f2c297; margin:30px 0;" />
      <p style="font-size:14px; color:#7b4f24;">Gracias por confiar en nosotros.<br/>El equipo de Gonzalo's Restaurant 🍽️</p>
    </div>
  `,
    });

    return res
      .status(200)
      .json({ message: "Código enviado a tu correo electrónico" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function resetPassword(req, res) {
  try {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword) {
      return res
        .status(400)
        .json({ error: "Todos los campos son obligatorios." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !user.password_reset_code) {
      return res
        .status(404)
        .json({ error: "Usuario no válido o sin solicitud activa." });
    }

    const isMatch = await bcrypt.compare(code, user.password_reset_code);
    if (!isMatch) {
      return res.status(400).json({ error: "Código incorrecto." });
    }

    user.password_hash = await bcrypt.hash(newPassword, 10);
    user.password_reset_code = null;
    await user.save();

    return res
      .status(200)
      .json({ message: "Contraseña actualizada correctamente." });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Error al restablecer la contraseña." });
  }
}

export async function verifyResetCode(req, res) {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({ error: "Email y código son requeridos." });
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !user.password_reset_code) {
      return res.status(404).json({ error: "Usuario no válido o sin código activo." });
    }

    const isMatch = await bcrypt.compare(code, user.password_reset_code);
    if (!isMatch) {
      return res.status(400).json({ error: "Código incorrecto." });
    }

    return res.status(200).json({ message: "Código verificado correctamente." });
  } catch (error) {
    console.error("Error en verifyResetCode:", error);
    return res.status(500).json({ error: "Error al verificar el código." });
  }
}
