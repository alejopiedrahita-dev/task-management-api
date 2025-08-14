const express = require('express');
const router = express.Router();

// Importar controladores
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats
} = require('../controllers/userController');

// Importar middleware
const { authenticate, requireAdmin } = require('../middleware/auth');

// Importar validaciones
const { mongoIdValidation } = require('../utils/validations');

// Todas las rutas requieren autenticación
router.use(authenticate);

/**
 * @route   GET /api/users
 * @desc    Obtener todos los usuarios (solo admin)
 * @access  Private (Admin only)
 */
router.get('/', requireAdmin, getAllUsers);

/**
 * @route   GET /api/users/stats
 * @desc    Obtener estadísticas de usuarios (solo admin)
 * @access  Private (Admin only)
 */
router.get('/stats', requireAdmin, getUserStats);

/**
 * @route   GET /api/users/:id
 * @desc    Obtener usuario por ID (solo admin)
 * @access  Private (Admin only)
 * @param   {string} id - ID del usuario
 */
router.get('/:id', requireAdmin, mongoIdValidation, getUserById);

/**
 * @route   PUT /api/users/:id
 * @desc    Actualizar usuario (solo admin)
 * @access  Private (Admin only)
 * @param   {string} id - ID del usuario
 * @body    {object} updates - Campos a actualizar
 */
router.put('/:id', requireAdmin, mongoIdValidation, updateUser);

/**
 * @route   DELETE /api/users/:id
 * @desc    Eliminar/desactivar usuario (solo admin)
 * @access  Private (Admin only)
 * @param   {string} id - ID del usuario
 */
router.delete('/:id', requireAdmin, mongoIdValidation, deleteUser);

module.exports = router;