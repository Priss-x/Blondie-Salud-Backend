const express = require("express")
const router = express.Router()
const {iniciarSesion} = require("../controllers/auth.controller")

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica al usuario y genera un token JWT.
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@blondiesalud.cl
 *               password:
 *                 type: string
 *                 example: "9999"
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso
 *       400:
 *         description: Datos incompletos
 *       401:
 *         description: Credenciales incorrectas
 *       500:
 *         description: Error interno al iniciar sesión
 */
router.post("/login", iniciarSesion)

module.exports = router