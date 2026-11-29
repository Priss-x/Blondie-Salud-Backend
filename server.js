require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const agendamientoRoutes = require("./routes/agendamiento.routes");
const pacientesRoutes = require("./routes/pacientes.routes");
const serviciosRoutes = require("./routes/servicios.routes")

const app = express();
const PORT = process.env.PORT || 3000;
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./docs/swagger");

app.use(cors());
app.use(express.json());
app.use("/api/agendamientos", agendamientoRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/auth", authRoutes);

app.get("/api", (req, res) => {
    res.json({mensaje: "API de Blondie-Salud funcionando correctamente"});
});

app.use("/api/pacientes", pacientesRoutes);
app.get("/api-docs.json", (req, res) => {res.json(swaggerSpec);});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.listen(PORT, () => {console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
