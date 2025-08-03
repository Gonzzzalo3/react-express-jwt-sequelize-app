import { User } from "../models/index.js";
import bcrypt from "bcrypt";

export async function getUser(req, res) {
  try {
    const userId = req.user.id;

    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password_hash", "verification_code"] },
    });

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Error: " + error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function editUser(req, res) {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const {
      name,
      last_name,
      username,
      email,
      gender,       
      birthdate    
    } = req.body;

    if (name !== undefined) user.name = name;
    if (last_name !== undefined) user.last_name = last_name;
    if (username !== undefined) user.username = username;
    if (email !== undefined) user.email = email;
    if (gender !== undefined) user.gender = gender;
    if (birthdate !== undefined) user.birthdate = birthdate;

    await user.save();

    return res.status(200).json({ message: "Perfil actualizado", user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function deleteUser(req, res) {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    await user.destroy();

    return res.status(200).json({ message: "Cuenta eliminado correctamente" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function changePassword(req, res) {
  try {
    // 1) Validar que venga body
    if (!req.body) {
      return res.status(400).json({ error: "Petición sin datos" });
    }

    const { currentPassword, newPassword } = req.body;

    // 2) Campos obligatorios
    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ error: "Debes enviar currentPassword y newPassword" });
    }

    // 3) Usuario autenticado
    if (!req.user?.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    // 4) Buscar usuario
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // 5) Verificar hash existente
    if (!user.password_hash) {
      return res
        .status(400)
        .json({ error: "Usuario sin contraseña registrada" });
    }

    // 6) Comparar contraseña actual
    const match = await bcrypt.compare(currentPassword, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Contraseña actual incorrecta" });
    }

    // 7) Hashear y guardar nueva contraseña
    user.password_hash = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res
      .status(200)
      .json({ message: "Contraseña actualizada correctamente" });
  } catch (err) {
    console.error("❌ changePassword error:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
