const bcrypt = require("bcryptjs");
const UserModel = require("../models/user");

const register = async (req, res) => {
    try {
        const { name, nick, email, password, role } = req.body;

        // validar email
        const emailExists = await UserModel.findByEmail(email);
        if (emailExists) {
            return res.status(400).send({
                message: "El correo ya está registrado"
            });
        }

        // validar nick
        const nickExists = await UserModel.findByNick(nick);
        if (nickExists) {
            return res.status(400).send({
                message: "El nick ya está en uso"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const userId = await UserModel.create({
            name,
            nick,
            email,
            password: hash,
            role
        });

        return res.status(201).send({
            message: "Usuario registrado correctamente",
            userId
        });

    } catch (error) {
        return res.status(500).send({
            error: error.message
        });
    }
};

const pruebaUser = (req, res) => {
    return res.status(200).send({
        message: "mensaje de prueba"
    });
};

module.exports = {
    register,
    pruebaUser
};