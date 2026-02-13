//modulos
const jwt = require("jwt-simple");
const moment = require("moment");
//clave secreta
const libjwt = require("../services/jwt");
const secret = libjwt.secret;
//Middleware de autenticación
exports.auth = (req, res, next) => {
    //comprobar si el token existe
    if (!req.headers.authorization) {
        return res.status(403).send({
            status: "error",
            message: "La petición no tiene la cabecera de autenticación"
        });
    }
    //limpiar el token y quitar comillas
    let token = req.headers.authorization.replace(/['"]+/g, '');//quitar comillas del token
    //decofificar token
    try {
        let payload = jwt.decode(token, secret);
        //comprobar si el token ha expirado
        if (payload.exp <= moment().unix()) {
            return res.status(401).send({
                status: "error",
                message: "El token ha expirado"
            });
        }
        //adjuntar usuario identificado a la request
        req.user = payload;
        
    } catch (error) {
        return res.status(404).send({
            status: "error",
            message: "Token no válido",
            
        })
    }
    
    //pasar a ejecución
    next();
}