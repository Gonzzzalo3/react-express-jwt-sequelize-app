import { User } from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

//REGISTRO
export async function registerUser(req, res) {
  try {
    const { name, last_name, gender, birthdate, username, password, email } = req.body;

    // Verifica que no falte ningún campo obligatorio
    if (
      !name ||
      !last_name ||
      !username ||
      !email ||
      !password ||
      !gender ||
      !birthdate
    ) {
      return res.status(400).json({ error: "Por favor rellene todos los campos" });
    }

    // Verifica si el nombre de usuario ya está registrado
    const UserExists = await User.findOne({ where: { username } });
    if (UserExists) {
      return res.status(409).json({ error: "El nombre usuario ingresado ya está registrado" });
    }

    // Verifica si el correo ya está registrado
    const EmailExists = await User.findOne({ where: { email } });
    if (EmailExists) {
      return res.status(409).json({ error: "El correo ingresado ya está registrado" });
    }

    // Hashea la contraseña antes de guardarla
    const password_hash = await bcrypt.hash(password, 10);

    // Genera un código de verificación aleatorio y lo hashea
    const rawCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashCode = await bcrypt.hash(rawCode, 10);

    // Crea el nuevo usuario en la base de datos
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

    // Configura el transporte para enviar el correo de verificación
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Envía el correo con el código de verificación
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

    // Genera el token JWT para el nuevo usuario
    const token = jwt.sign({ id: newUser.id }, process.env.SECRET, {
      expiresIn: "1d",
    });

    // Devuelve la respuesta con los datos del usuario y el token
    return res.status(201).json({
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      token,
      message: "Usuario registrado",
    });
  } catch (error) {
    // Captura cualquier error inesperado y devuelve un mensaje genérico
    console.log("Se produjo un error: " + error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

//Login
export async function loginUser(req, res) {
  try {
    const { username, password } = req.body;

    // Verifica que se hayan enviado ambos campos
    if (!username || !password) {
      return res.status(400).json({
        error: "Por favor rellene todos los campos",
      });
    }

    // Busca al usuario por nombre de usuario
    const userValidation = await User.findOne({ where: { username } });

    // Si no existe, devuelve error de credenciales
    if (!userValidation) {
      return res.status(401).json({
        error: "Error. Credenciales incorrectas.",
      });
    }

    // Compara la contraseña ingresada con el hash guardado
    const passValidation = await bcrypt.compare(
      password,
      userValidation.password_hash
    );

    // Si no coinciden, devuelve error de credenciales
    if (!passValidation) {
      return res.status(401).json({
        error: "Error. Credenciales incorrectas.",
      });
    }

    // Genera un token JWT válido por 1 día
    const token = jwt.sign({ id: userValidation.id }, process.env.SECRET, {
      expiresIn: "1d",
    });

    console.log("Sesión iniciada");

    // Devuelve los datos del usuario junto con el token
    return res.status(200).json({
      id: userValidation.id,
      username: userValidation.username,
      email: userValidation.email,
      is_verified: userValidation.is_verified,
      token,
      message: "Login exitoso...",
    });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error("Se produjo un error: " + error.message);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function verifyAccount(req, res) {
  try {
    const { code } = req.body;
    const user_id = req.user.id;

    // Busca al usuario por su ID
    const user = await User.findByPk(user_id);

    console.log("Código recibido:", code);
    console.log("Código guardado:", user.verification_code);

    // Si el usuario no existe, devuelve error
    if (!user) {
      return res.status(404).json({ error: "Error, usuario no encontrado" });
    }

    // Si no se envió el código, devuelve error
    if (!code) {
      return res.status(400).json({ error: "Error, código vacío" });
    }

    // Compara el código ingresado con el código guardado (hasheado)
    const isMatch = await bcrypt.compare(code, user.verification_code);

    // Si no coinciden, devuelve error
    if (!isMatch) {
      return res.status(400).json({ error: "El código no es correcto" });
    }

    // Marca al usuario como verificado y elimina el código
    user.is_verified = true;
    user.verification_code = null;

    // Guarda los cambios en la base de datos
    await user.save();

    // Devuelve confirmación de verificación
    return res.status(200).json({ message: "Cuenta verificada" });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function requestPasswordReset(req, res) {
  try {
    const { email } = req.body;

    // Verifica que se haya enviado el campo de email
    if (!email) {
      return res.status(400).json({ error: "Falta rellenar el campo de email" });
    }

    // Busca al usuario por su correo
    const user = await User.findOne({ where: { email } });

    // Si no existe, devuelve error
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Genera un código de recuperación aleatorio y lo hashea
    const rawResetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedResetCode = await bcrypt.hash(rawResetCode, 10);

    // Guarda el código hasheado en el usuario
    user.password_reset_code = hashedResetCode;
    await user.save();

    // Configura el transporte para enviar el correo
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_PASS,
      },
    });

    // Envía el correo con el código de recuperación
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

    // Devuelve confirmación de envío
    return res.status(200).json({ message: "Código enviado a tu correo electrónico" });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function resetPassword(req, res) {
  try {
    const { email, code, newPassword } = req.body;

    // Verifica que todos los campos hayan sido enviados
    if (!email || !code || !newPassword) {
      return res.status(400).json({ error: "Todos los campos son obligatorios." });
    }

    // Busca al usuario por su correo
    const user = await User.findOne({ where: { email } });

    // Si no existe o no tiene una solicitud activa, devuelve error
    if (!user || !user.password_reset_code) {
      return res.status(404).json({ error: "Usuario no válido o sin solicitud activa." });
    }

    // Compara el código ingresado con el código guardado (hasheado)
    const isMatch = await bcrypt.compare(code, user.password_reset_code);

    // Si no coinciden, devuelve error
    if (!isMatch) {
      return res.status(400).json({ error: "Código incorrecto." });
    }

    // Hashea la nueva contraseña y elimina el código de recuperación
    user.password_hash = await bcrypt.hash(newPassword, 10);
    user.password_reset_code = null;

    // Guarda los cambios en la base de datos
    await user.save();

    // Devuelve confirmación de actualización
    return res.status(200).json({ message: "Contraseña actualizada correctamente." });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error(error);
    return res.status(500).json({ error: "Error al restablecer la contraseña." });
  }
}

export async function verifyResetCode(req, res) {
  try {
    const { email, code } = req.body;

    // Verifica que se hayan enviado ambos campos
    if (!email || !code) {
      return res.status(400).json({ error: "Email y código son requeridos." });
    }

    // Busca al usuario por su correo
    const user = await User.findOne({ where: { email } });

    // Si no existe o no tiene un código activo, devuelve error
    if (!user || !user.password_reset_code) {
      return res.status(404).json({ error: "Usuario no válido o sin código activo." });
    }

    // Compara el código ingresado con el código guardado (hasheado)
    const isMatch = await bcrypt.compare(code, user.password_reset_code);

    // Si no coinciden, devuelve error
    if (!isMatch) {
      return res.status(400).json({ error: "Código incorrecto." });
    }

    // Si todo está bien, confirma que el código es válido
    return res.status(200).json({ message: "Código verificado correctamente." });
  } catch (error) {
    // Captura errores inesperados y devuelve un mensaje genérico
    console.error("Error en verifyResetCode:", error);
    return res.status(500).json({ error: "Error al verificar el código." });
  }
}
