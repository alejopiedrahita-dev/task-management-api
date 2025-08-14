const express = require('express');
const router = express.Router();

// Importar controladores
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  addComment,
  getTaskStats,
  searchTasks
} = require('../controllers/taskController');

// Importar middleware
const { authenticate, requireAdmin } = require('../middleware/auth');

// Importar validaciones
const {
  createTaskValidation,
  updateTaskValidation,
  addCommentValidation,
  taskQueryValidation,
  mongoIdValidation
} = require('../utils/validations');

// Todas las rutas requieren autenticación
router.use(authenticate);

/**
 * @route   GET /api/tasks
 * @desc    Obtener todas las tareas con filtros y paginación
 * @access  Private
 * @query   {number} page - Página (default: 1)
 * @query   {number} limit - Límite por página (default: 10, max: 100)
 * @query   {string} status - Filtrar por estado
 * @query   {string} priority - Filtrar por prioridad
 * @query   {string} category - Filtrar por categoría
 * @query   {string} assignedTo - Filtrar por usuario asignado
 * @query   {string} search - Búsqueda de texto
 * @query   {string} sortBy - Campo para ordenar (default: createdAt)
 * @query   {string} sortOrder - Orden: asc o desc (default: desc)
 */
router.get('/', taskQueryValidation, getTasks);

/**
 * @route   GET /api/tasks/search
 * @desc    Buscar tareas por texto
 * @access  Private
 * @query   {string} q - Término de búsqueda
 * @query   {number} limit - Límite de resultados (default: 10)
 */
router.get('/search', searchTasks);

/**
 * @route   GET /api/tasks/stats
 * @desc    Obtener estadísticas de tareas
 * @access  Private
 */
router.get('/stats', getTaskStats);

/**
 * @route   POST /api/tasks
 * @desc    Crear nueva tarea
 * @access  Private
 * @body    {object} task - Datos de la tarea
 */
router.post('/', createTaskValidation, createTask);

/**
 * @route   GET /api/tasks/:id
 * @desc    Obtener tarea por ID
 * @access  Private
 * @param   {string} id - ID de la tarea
 */
router.get('/:id', mongoIdValidation, getTaskById);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Actualizar tarea
 * @access  Private (propietario o asignado)
 * @param   {string} id - ID de la tarea
 * @body    {object} updates - Campos a actualizar
 */
router.put('/:id', mongoIdValidation, updateTaskValidation, updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Eliminar tarea
 * @access  Private (solo propietario o admin)
 * @param   {string} id - ID de la tarea
 */
router.delete('/:id', mongoIdValidation, deleteTask);

/**
 * @route   POST /api/tasks/:id/comments
 * @desc    Agregar comentario a una tarea
 * @access  Private (propietario, asignado o admin)
 * @param   {string} id - ID de la tarea
 * @body    {object} comment - {text: string}
 */
router.post('/:id/comments', addCommentValidation, addComment);

module.exports = router;