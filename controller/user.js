const pruebaUser =(req, res)=>{
    return res.status(200).send({
        message:"mensaje de prueba"
    });
}

//exportar acciones
module.exports={
    pruebaUser
}