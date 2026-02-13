//dependencias
const express= require("express");
const router= express.Router();
const UserController= require("../controller/user");
//middleware
const check = require("../middleware/auth");

//definir rutas
router.get("/prueba-usuario",check.auth, UserController.pruebaUser);//ruta de prueba
router.post("/register", UserController.register); //ruta de registro de usuario
router.post("/login", UserController.login); //ruta de login de usuario

//exportar router
module.exports = router;
