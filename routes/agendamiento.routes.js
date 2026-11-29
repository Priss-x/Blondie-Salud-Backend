const express = require("express")
const router = express.Router()

const { agendarHora, agendarExamen, reagendarHora, cancelarHora, obtenerMisReservas, obtenerTodasReservas, actualizarEstadoExamen } = require("../controllers/agendamientos.controller")
const { verificarToken, permitirRoles } = require("../middlewares/auth.middleware")

/**
 * @swagger
 * /api/agendamientos/mis-reservas:
 *   get:
 *     summary: Ver mis reservas
 *     description: Permite al paciente consultar sus propias reservas mediante JWT.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reservas del paciente
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 */
router.get("/mis-reservas", verificarToken, permitirRoles("paciente"), obtenerMisReservas)

/**
 * @swagger
 * /api/agendamientos/horas:
 *   post:
 *     summary: Agendar hora médica
 *     description: Permite al paciente reservar una hora médica utilizando su propio RUN.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [run, especialidad, medico, fecha, hora]
 *             properties:
 *               run:
 *                 type: string
 *                 example: "12345678-5"
 *               especialidad:
 *                 type: string
 *                 example: "Medicina General"
 *               medico:
 *                 type: string
 *                 example: "Dr. Leorio Paladiknight"
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2026-12-15"
 *               hora:
 *                 type: string
 *                 example: "09:00"
 *     responses:
 *       201:
 *         description: Hora médica agendada correctamente
 *       400:
 *         description: Todos los campos son obligatorios
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos o RUN diferente al autenticado
 *       409:
 *         description: Esta hora ya está ocupada para ese médico
 */
router.post("/horas", verificarToken, permitirRoles("paciente"), agendarHora)

/**
 * @swagger
 * /api/agendamientos/examenes:
 *   post:
 *     summary: Agendar toma de muestras
 *     description: Permite al paciente reservar una hora para toma de muestras.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [run, examen, fecha, hora]
 *             properties:
 *               run:
 *                 type: string
 *                 example: "12345678-5"
 *               examen:
 *                 type: string
 *                 example: "Toma de muestras"
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2026-12-15"
 *               hora:
 *                 type: string
 *                 example: "07:30"
 *     responses:
 *       201:
 *         description: Examen agendado correctamente
 *       400:
 *         description: Todos los campos son obligatorios
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos o RUN diferente al autenticado
 *       409:
 *         description: Este horario de laboratorio ya está ocupado
 */
router.post("/examenes", verificarToken, permitirRoles("paciente"), agendarExamen)

/**
 * @swagger
 * /api/agendamientos/horas/{numeroOrden}:
 *   put:
 *     summary: Reagendar hora médica
 *     description: Permite modificar la fecha y hora de una reserva propia que no esté cancelada.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1001
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fecha, hora]
 *             properties:
 *               fecha:
 *                 type: string
 *                 format: date
 *                 example: "2026-12-16"
 *               hora:
 *                 type: string
 *                 example: "10:00"
 *     responses:
 *       200:
 *         description: Hora médica reagendada correctamente
 *       400:
 *         description: Fecha u hora faltante o reserva cancelada
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos o reserva de otro paciente
 *       404:
 *         description: No se encontró la reserva
 *       409:
 *         description: Ese horario ya está ocupado para ese médico
 */
router.put("/horas/:numeroOrden", verificarToken, permitirRoles("paciente"), reagendarHora)

/**
 * @swagger
 * /api/agendamientos/horas/{numeroOrden}/cancelar:
 *   patch:
 *     summary: Cancelar hora médica
 *     description: Cambia el estado de una reserva propia a Cancelada.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1001
 *     responses:
 *       200:
 *         description: Hora médica cancelada correctamente
 *       400:
 *         description: Esta hora ya fue cancelada
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos o reserva de otro paciente
 *       404:
 *         description: No se encontró la reserva
 */
router.patch("/horas/:numeroOrden/cancelar", verificarToken, permitirRoles("paciente"), cancelarHora)

/**
 * @swagger
 * /api/agendamientos/reservas:
 *   get:
 *     summary: Consultar todas las reservas
 *     description: Acceso permitido al administrador y recepcionista.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Listado de todas las reservas médicas y de laboratorio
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
 *     description: Acceso exclusivo del recepcionista.
 *     tags: [Agendamientos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: numeroOrden
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1001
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
 *                 example: "Finalizado"
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente
 *       400:
 *         description: Estado no válido
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 *       404:
 *         description: No se encontró la reserva
 */
router.patch("/examenes/:numeroOrden/estado", verificarToken, permitirRoles("recepcionista"), actualizarEstadoExamen)

module.exports = router