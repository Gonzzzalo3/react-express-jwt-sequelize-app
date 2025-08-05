import { User } from "../models/index.js";
import bcrypt from "bcrypt";

export async function getUser(req, res) {
  try {
    const userId = req.user.id;

    // Busca al usuario por su ID, excluyendo campos sensibles
    const user = await User.findByPk(userId, {
      attributes: { exclude: ["password_hash", "verification_code"] },
    });

    // Si no se encuentra, devuelve error
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Devuelve los datos del perfil
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error: " + error);
    return res.status(500).json({ error: "Error interno en el servidor" });
  }
}

export async function editUser(req, res) {
  try {
    const user = await User.findByPk(req.user.id);

    // Si no se encuentra, devuelve error
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Actualiza solo los campos que fueron enviados
    const {
      name,
      last_name,
      username,
      email,
      gender,
      birthdate,
    } = req.body;

    if (name !== undefined) user.name = name;
    if (last_name !== undefined) user.last_name = last_name;
    if (username !== undefined) user.username = username;
    if (email !== undefined) user.email = email;
    if (gender !== undefined) user.gender = gender;
    if (birthdate !== undefined) user.birthdate = birthdate;

    // Guarda los cambios
    await user.save();

    // Devuelve confirmación y datos actualizados
    return res.status(200).json({ message: "Perfil actualizado", user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}

export async function deleteUser(req, res) {
  try {
    const user = await User.findByPk(req.user.id);

    // Si no se encuentra, devuelve error
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Elimina el usuario de la base de datos
    await user.destroy();

    // Devuelve confirmación
    return res.status(200).json({ message: "Cuenta eliminada correctamente" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
export async function changePassword(req, res) {
  try {
    // Verifica que el cuerpo de la petición exista
    if (!req.body) {
      return res.status(400).json({ error: "Petición sin datos" });
    }

    const { currentPassword, newPassword } = req.body;

    // Verifica que se hayan enviado ambos campos
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "Debes enviar currentPassword y newPassword" });
    }

    // Verifica que el usuario esté autenticado
    if (!req.user?.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    // Busca al usuario por su ID
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // Verifica que tenga una contraseña registrada
    if (!user.password_hash) {
      return res.status(400).json({ error: "Usuario sin contraseña registrada" });
    }

    // Compara la contraseña actual con la guardada
    const match = await bcrypt.compare(currentPassword, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Contraseña actual incorrecta" });
    }

    // Hashea y guarda la nueva contraseña
    user.password_hash = await bcrypt.hash(newPassword, 10);
    await user.save();

    // Devuelve confirmación
    return res.status(200).json({ message: "Contraseña actualizada correctamente" });
  } catch (err) {
    console.error("changePassword error:", err);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
}
