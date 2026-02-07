//dependencias
const express= require("express");
const router= express.Router();
const UserController= require("../controller/user");

//definir rutas
router.get("/prueba-usuario", UserController.pruebaUser);

//exportar router
module.exports = router;
