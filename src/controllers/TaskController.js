const Task = require('../models/task');
const { validationResult } = require('express-validator');

// Crear tarea
const createTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, priority, dueDate, category, tags } = req.body;

    const task = new Task({
      title,
      description,
      priority: priority || 'medium',
      dueDate,
      category,
      tags: tags || [],
      createdBy: req.userId
    });

    await task.save();
    await task.populate('createdBy', 'username email');

    res.status(201).json({
      message: 'Tarea creada exitosamente',
      task
    });

  } catch (error) {
    console.error('Error creando tarea:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener todas las tareas del usuario
const getTasks = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      priority, 
      category,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Construir query base
    let query = {};
    
    // Si no es admin, solo mostrar sus tareas
    if (req.userRole !== 'admin') {
      query.createdBy = req.userId;
    }

    // Filtros
    if (status) {
      query.status = status;
    }

    if (priority) {
      query.priority = priority;
    }

    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Configurar ordenamiento
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const tasks = await Task.find(query)
      .populate('createdBy', 'username email')
      .sort(sort)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Task.countDocuments(query);

    res.json({
      tasks,
      totalPages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      total,
      hasNextPage: parseInt(page) * parseInt(limit) < total,
      hasPrevPage: parseInt(page) > 1
    });

  } catch (error) {
    console.error('Error obteniendo tareas:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener tarea por ID
const getTaskById = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId)
      .populate('createdBy', 'username email')
      .populate('comments.author', 'username email');

    if (!task) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    // Verificar permisos
    if (req.userRole !== 'admin' && task.createdBy._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'No tienes permisos para ver esta tarea' });
    }

    res.json(task);

  } catch (error) {
    console.error('Error obteniendo tarea:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Actualizar tarea
const updateTask = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { taskId } = req.params;
    const updates = req.body;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    // Verificar permisos
    if (req.userRole !== 'admin' && task.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'No tienes permisos para editar esta tarea' });
    }

    // Actualizar campos
    Object.keys(updates).forEach(key => {
      if (updates[key] !== undefined) {
        task[key] = updates[key];
      }
    });

    task.updatedAt = new Date();
    
    // Si se marca como completada, agregar fecha de completado
    if (updates.status === 'completed') {
      task.completedAt = new Date();
    } else if (updates.status && updates.status !== 'completed') {
      task.completedAt = null;
    }

    await task.save();
    await task.populate('createdBy', 'username email');

    res.json({
      message: 'Tarea actualizada exitosamente',
      task
    });

  } catch (error) {
    console.error('Error actualizando tarea:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Eliminar tarea
const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    // Verificar permisos
    if (req.userRole !== 'admin' && task.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'No tienes permisos para eliminar esta tarea' });
    }

    await Task.findByIdAndDelete(taskId);

    res.json({ message: 'Tarea eliminada exitosamente' });

  } catch (error) {
    console.error('Error eliminando tarea:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Agregar comentario a tarea
const addComment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { taskId } = req.params;
    const { content } = req.body;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    // Verificar permisos
    if (req.userRole !== 'admin' && task.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'No tienes permisos para comentar en esta tarea' });
    }

    const comment = {
      content,
      author: req.userId,
      createdAt: new Date()
    };

    task.comments.push(comment);
    await task.save();
    
    await task.populate('comments.author', 'username email');

    const newComment = task.comments[task.comments.length - 1];

    res.status(201).json({
      message: 'Comentario agregado exitosamente',
      comment: newComment
    });

  } catch (error) {
    console.error('Error agregando comentario:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// Obtener estadísticas de tareas
const getTaskStats = async (req, res) => {
  try {
    let query = {};
    
    // Si no es admin, solo sus tareas
    if (req.userRole !== 'admin') {
      query.createdBy = req.userId;
    }

    // Estadísticas por estado
    const statusStats = await Task.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Estadísticas por prioridad
    const priorityStats = await Task.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Tareas por fecha de creación (últimos 7 días)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const dailyStats = await Task.aggregate([
      { 
        $match: { 
          ...query,
          createdAt: { $gte: weekAgo } 
        } 
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    // Total de tareas
    const totalTasks = await Task.countDocuments(query);

    // Tareas completadas
    const completedTasks = await Task.countDocuments({
      ...query,
      status: 'completed'
    });

    // Tareas vencidas
    const overdueTasks = await Task.countDocuments({
      ...query,
      status: { $ne: 'completed' },
      dueDate: { $lt: new Date() }
    });

    res.json({
      total: totalTasks,
      completed: completedTasks,
      overdue: overdueTasks,
      completionRate: totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0,
      statusStats: statusStats.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      priorityStats: priorityStats.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
      dailyStats
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  addComment,
  getTaskStats
};