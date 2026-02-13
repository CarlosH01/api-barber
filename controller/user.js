//dependencias y modulos
const bcrypt = require("bcryptjs");
//modelo
const UserModel = require("../models/user");
//services
const jwt = require("../services/jwt");
const register = async (req, res) => {
  try {
    let params = req.body;

    //validar si estan vacios
    if (params.name && params.nick && params.email && params.role) {
      // validar email
      const emailExists = await UserModel.findByEmail(params.email);
      if (emailExists) {
        return res.status(400).send({
          message: "El correo ya está registrado",
        });
      }

      // validar nick
      const nickExists = await UserModel.findByNick(params.nick);
      if (nickExists) {
        return res.status(400).send({
          message: "El nick ya está en uso",
        });
      }
      if (params.password && params.password.length >= 8) {
        const hash = await bcrypt.hash(params.password, 10);

        const userId = await UserModel.create({
          name: params.name,
          nick: params.nick,
          email: params.email,
          password: hash,
          role: params.role,
        });

        return res.status(201).send({
          message: "Usuario registrado correctamente",
          userId,
          name: params.name,
          email: params.email,
        });
      } else {
        return res.status(400).send({
          message: "La password debe tener mínimo 8 caracteres",
        });
      }
    } else {
      return res.status(400).send({
        messsage: "Por favor llene los campos",
      });
    }
  } catch (error) {
    return res.status(500).send({
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    //recoger datos
    const params = req.body;
    //buscar usuario por email
    let user = await UserModel.findByEmail(params.email);
    //validar email
    if (!user) {
      return res.status(400).send({
        message: "El correo no está registrado",
      });
    }
    //validar contraseña
    let passwordMatch = await bcrypt.compare(params.password, user.password);
    if (!passwordMatch) {
      return res.status(400).send({
        message: "Datos de acceso incorrectos",
      });
    }
    //token
    const token = jwt.createToken(user);
    //respuesta
    return res.status(200).send({
      message: "Bienvenido " + user.name,
      token,
    });
  } catch (error) {
    return res.status(500).send({
      message: "error en el servidor",
    });
  }
};

const pruebaUser = (req, res) => {
  return res.status(200).send({
    message: "mensaje de prueba",
    usuario: req.user,
  });
};

module.exports = {
  register,
  pruebaUser,
  login,
};
