// importar dependencias
const express= require('express') ;
const cors = require('cors') ;
const pool  = require('./database/connection.js') ;

// crear servidor
const app = express();
const PORT = 3000;


// CONFIGURACIONES


// configurar cors
app.use(cors());

// convertir los datos del body a objetos JS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// RUTA DE PRUEBA DB

app.get('/test-db', async (req, res) => {
    return res.status(200).json(
       { 
        "id": 1,
        "nombre":"Grillo",
        "message":"La Mary le monto cacho"
       }

    )
});


// CARGAR RUTAS
const UserRoutes = require("./routes/user");
//hacer las demas rutas
app.use("/api/users",UserRoutes);

// PONER SERVIDOR A ESCUCHAR



app.listen(PORT, () => {
  console.log(`🚀 API corriendo en http://localhost:${PORT}`);
});