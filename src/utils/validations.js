const { body, param, query } = require('express-validator');

// Validaciones para autenticación
const registerValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio')
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
    
  body('email')
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail()
    .isLength({ max: 255 })
    .withMessage('El email es demasiado largo'),
    
  body('password')
    .isLength({ min: 6 })
    .withMessage('La contraseña debe tener al menos 6 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('La contraseña debe contener al menos una mayúscula, una minúscula y un número')
];

const loginValidation = [
  body('email')
    .isEmail()
    .withMessage('Debe ser un email válido')
    .normalizeEmail(),
    
  body('password')
    .notEmpty()
    .withMessage('La contraseña es obligatoria')
];

const updateProfileValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('El nombre debe tener entre 2 y 50 caracteres'),
    
  body('avatar')
    .optional()
    .isURL()
    .withMessage('El avatar debe ser una URL válida')
];

const changePasswordValidation = [
  body('currentPassword')
    .notEmpty()
    .withMessage('La contraseña actual es obligatoria'),
    
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('La nueva contraseña debe tener al menos 6 caracteres')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('La nueva contraseña debe contener al menos una mayúscula, una minúscula y un número'),
    
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error('La confirmación de contraseña no coincide');
      }
      return true;
    })
];

// Validaciones para tareas
const createTaskValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('El título es obligatorio')
    .isLength({ min: 1, max: 100 })
    .withMessage('El título debe tener entre 1 y 100 caracteres'),
    
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('La descripción no puede exceder 1000 caracteres'),
    
  body('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Estado inválido'),
    
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Prioridad inválida'),
    
  body('category')
    .optional()
    .isIn(['work', 'personal', 'study', 'health', 'other'])
    .withMessage('Categoría inválida'),
    
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Fecha de vencimiento inválida')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('La fecha de vencimiento debe ser futura');
      }
      return true;
    }),
    
  body('assignedTo')
    .optional()
    .isMongoId()
    .withMessage('ID de usuario asignado inválido'),
    
  body('tags')
    .optional()
    .isArray()
    .withMessage('Las etiquetas deben ser un arreglo')
    .custom((tags) => {
      if (tags.some(tag => typeof tag !== 'string' || tag.trim().length === 0)) {
        throw new Error('Todas las etiquetas deben ser texto válido');
      }
      if (tags.length > 10) {
        throw new Error('Máximo 10 etiquetas permitidas');
      }
      return true;
    })
];

const updateTaskValidation = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('El título no puede estar vacío')
    .isLength({ min: 1, max: 100 })
    .withMessage('El título debe tener entre 1 y 100 caracteres'),
    
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('La descripción no puede exceder 1000 caracteres'),
    
  body('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Estado inválido'),
    
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Prioridad inválida'),
    
  body('category')
    .optional()
    .isIn(['work', 'personal', 'study', 'health', 'other'])
    .withMessage('Categoría inválida'),
    
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Fecha de vencimiento inválida')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('La fecha de vencimiento debe ser futura');
      }
      return true;
    }),
    
  body('assignedTo')
    .optional()
    .isMongoId()
    .withMessage('ID de usuario asignado inválido'),
    
  body('tags')
    .optional()
    .isArray()
    .withMessage('Las etiquetas deben ser un arreglo')
    .custom((tags) => {
      if (tags.some(tag => typeof tag !== 'string' || tag.trim().length === 0)) {
        throw new Error('Todas las etiquetas deben ser texto válido');
      }
      if (tags.length > 10) {
        throw new Error('Máximo 10 etiquetas permitidas');
      }
      return true;
    })
];

// Validación para agregar comentarios
const addCommentValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de tarea inválido'),
    
  body('text')
    .trim()
    .notEmpty()
    .withMessage('El comentario no puede estar vacío')
    .isLength({ min: 1, max: 500 })
    .withMessage('El comentario debe tener entre 1 y 500 caracteres')
];

// Validaciones para parámetros de consulta
const taskQueryValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La página debe ser un número positivo'),
    
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('El límite debe ser entre 1 y 100'),
    
  query('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed', 'cancelled'])
    .withMessage('Estado inválido'),
    
  query('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Prioridad inválida'),
    
  query('category')
    .optional()
    .isIn(['work', 'personal', 'study', 'health', 'other'])
    .withMessage('Categoría inválida'),
    
  query('assignedTo')
    .optional()
    .isMongoId()
    .withMessage('ID de usuario asignado inválido'),
    
  query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('El término de búsqueda debe tener entre 1 y 100 caracteres')
];

// Validación para parámetros ID
const mongoIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID inválido')
];

module.exports = {
  // Autenticación
  registerValidation,
  loginValidation,
  updateProfileValidation,
  changePasswordValidation,
  
  // Tareas
  createTaskValidation,
  updateTaskValidation,
  addCommentValidation,
  taskQueryValidation,
  
  // Generales
  mongoIdValidation
};