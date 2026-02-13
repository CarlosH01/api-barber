//importar dependencias
const jwt = require("jwt-simple");
const moment = require("moment");

//clave secreta para codificar y decodificar el token
const secret="CLAVE_SECRETA_para_la_barber_1999";

//crear funcion para generar token
const createToken = (user) => {
    const payload = {
        id: user.id,
        name: user.name,
        nick: user.nick,
        email: user.email,
        role: user.role,
        iat: moment().unix(),//fecha de creación del token
        exp: moment().add(15, "days").unix()//fecha de expiración del token
    }
    //devolver token codificado
    return jwt.encode(payload, secret);
}

module.exports = {secret, createToken}