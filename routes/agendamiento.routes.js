
const express = require("express")
const router = express.Router()

const {agendarHora, agendarExamen, reagendarHora, cancelarHora, obtenerMisReservas, obtenerTodasReservas, actualizarEstadoExamen} = require("../controllers/agendamientos.controller")
const {verificarToken, permitirRoles} = require("../middlewares/auth.middleware")

/**
 * @swagger
 * /api/agendamientos/mis-reservas:
 *   get:
 *     summary: Ver mis reservas
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reservas del paciente
 */
router.get("/mis-reservas", verificarToken, permitirRoles("paciente"), obtenerMisReservas)
/**
 * @swagger
 * /api/agendamientos/horas:
 *   post:
 *     summary: Agendar hora médica
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Hora médica agendada correctamente
 */
router.post("/horas", verificarToken, permitirRoles("paciente"), agendarHora)
/**
 * @swagger
 * /api/agendamientos/examenes:
 *   post:
 *     summary: Agendar toma de muestras
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Examen agendado correctamente
 */
router.post("/examenes", verificarToken, permitirRoles("paciente"), agendarExamen)
/**
 * @swagger
 * /api/agendamientos/horas/{numeroOrden}:
 *   put:
 *     summary: Reagendar hora médica
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Hora médica reagendada correctamente
 */
router.put("/horas/:numeroOrden", verificarToken, permitirRoles("paciente"), reagendarHora)

/**
 * @swagger
 * /api/agendamientos/horas/{numeroOrden}/cancelar:
 *   patch:
 *     summary: Cancelar hora médica
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200: 
 *          description: Hora médica cancelada correctamente
 */

router.patch("/horas/:numeroOrden/cancelar", verificarToken, permitirRoles("paciente"), cancelarHora)

/**
 * @swagger
 * /api/agendamientos/reservas:
 *   get:
 *     summary: Consultar todas las reservas
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Listado de todas las reservas
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 */
router.get("/reservas", verificarToken, permitirRoles("admin", "recepcionista"), obtenerTodasReservas)

/**
 * @swagger
 * /api/agendamientos/examenes/{numeroOrden}/estado:
 *   patch:
 *     summary: Actualizar estado de examen
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [estado]
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [Agendado, Muestra tomada, Finalizado]
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente
 *       400:
 *         description: Estado no válido
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Usuario sin permisos
 *       404:
 *         description: Reserva no encontrada
 */
router.patch("/examenes/:numeroOrden/estado", verificarToken, permitirRoles("recepcionista"), actualizarEstadoExamen)
module.exports = router
