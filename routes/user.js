//dependencias
const express= require("express");
const router= express.Router();
const UserController= require("../controller/user");

//definir rutas
router.get("/prueba-usuario", UserController.pruebaUser);//ruta de prueba
router.post("/register", UserController.register); //ruta de registro de usuario
router.post("/login", UserController.login); //ruta de login de usuario

//exportar router
module.exports = router;
