const express = require("express");
const router = express.Router();

const{obtenerPacientes, crearPaciente, actualizarPaciente, eliminarPaciente, obtenerMiPerfil} = require("../controllers/pacientes.controller");
const{verificarToken, permitirRoles} = require("../middlewares/auth.middleware");

/**
 * @swagger
 * components:
 *   schemas:
 *     Paciente:
 *       type: object
 *       properties:
 *         run:
 *           type: string
 *           example: "12345678-5"
 *         nombre:
 *           type: string
 *           example: "Paciente"
 *         apellidos:
 *           type: string
 *           example: "Prueba"
 *         email:
 *           type: string
 *           format: email
 *           example: "prueba@ejemplo.com"
 *         fechaNacimiento:
 *           type: string
 *           format: date
 *           example: "1995-01-01"
 *         region:
 *           type: string
 *           example: "Metropolitana"
 *         comuna:
 *           type: string
 *           example: "Pudahuel"
 *         direccion:
 *           type: string
 *           example: "Direccion de prueba"
 */

/**
 * @swagger
 * /api/pacientes:
 *   get:
 *     summary: Obtener todos los pacientes
 *     description: Acceso permitido al administrador y recepcionista.
 *     tags: [Pacientes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pacientes sin contraseñas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Paciente'
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 *
 *   post:
 *     summary: Registrar un paciente
 *     description: Registro público de pacientes con contraseña cifrada mediante bcrypt.
 *     tags: [Pacientes]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [run, email, password]
 *             properties:
 *               run:
 *                 type: string
 *                 example: "12345678-5"
 *               nombre:
 *                 type: string
 *                 example: "Paciente"
 *               apellidos:
 *                 type: string
 *                 example: "Prueba"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "prueba@ejemplo.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "Prueba123"
 *               fechaNacimiento:
 *                 type: string
 *                 format: date
 *                 example: "1995-01-01"
 *               region:
 *                 type: string
 *                 example: "Metropolitana"
 *               comuna:
 *                 type: string
 *                 example: "Pudahuel"
 *               direccion:
 *                 type: string
 *                 example: "Direccion de prueba"
 *     responses:
 *       201:
 *         description: Paciente registrado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: "Paciente registrado correctamente"
 *                 paciente:
 *                   $ref: '#/components/schemas/Paciente'
 *       400:
 *         description: RUN, correo o contraseña faltante
 *       409:
 *         description: RUN o correo ya registrado
 *       500:
 *         description: Error al registrar el paciente
 */

/**
 * @swagger
 * /api/pacientes/mi-perfil:
 *   get:
 *     summary: Consultar mi perfil
 *     description: Permite al paciente consultar sus propios datos mediante JWT.
 *     tags: [Pacientes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del paciente sin contraseña
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 *       404:
 *         description: No se encontró el perfil
 */

/**
 * @swagger
 * /api/pacientes/{run}:
 *   put:
 *     summary: Actualizar un paciente
 *     description: Acceso permitido al administrador y recepcionista. El RUN no puede modificarse.
 *     tags: [Pacientes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: run
 *         required: true
 *         schema:
 *           type: string
 *           example: "12345678-5"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Paciente"
 *               apellidos:
 *                 type: string
 *                 example: "Actualizado"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "prueba@ejemplo.com"
 *               comuna:
 *                 type: string
 *                 example: "Pudahuel"
 *               fechaNacimiento:
 *                 type: string
 *                 format: date
 *               region:
 *                 type: string
 *               direccion:
 *                 type: string
 *               password:
 *                 type: string
 *                 format: password
 *                 minLength: 6
 *           example:
 *             nombre: "Paciente"
 *             apellidos: "Actualizado"
 *             email: "prueba@ejemplo.com"
 *             comuna: "Pudahuel"
 *     responses:
 *       200:
 *         description: Paciente actualizado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: "Paciente actualizado correctamente"
 *                 paciente:
 *                   $ref: '#/components/schemas/Paciente'
 *       400:
 *         description: La contraseña debe tener al menos 6 caracteres
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 *       404:
 *         description: Paciente no encontrado
 *       500:
 *         description: Error al actualizar el paciente
 *
 *   delete:
 *     summary: Eliminar un paciente
 *     description: Acceso exclusivo del administrador.
 *     tags: [Pacientes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: run
 *         required: true
 *         schema:
 *           type: string
 *           example: "12345678-5"
 *     responses:
 *       200:
 *         description: Paciente eliminado correctamente
 *       401:
 *         description: Token no válido o no proporcionado
 *       403:
 *         description: Usuario sin permisos
 *       404:
 *         description: Paciente no encontrado
 */

router.get("/", verificarToken, permitirRoles("admin", "recepcionista"), obtenerPacientes)
router.post("/", crearPaciente)
router.get("/mi-perfil", verificarToken, permitirRoles("paciente"), obtenerMiPerfil)
router.put("/:run", verificarToken, permitirRoles("admin", "recepcionista"), actualizarPaciente)
router.delete("/:run", verificarToken, permitirRoles("admin"), eliminarPaciente)

module.exports = router