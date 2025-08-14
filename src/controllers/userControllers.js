const getSystemStats = async (req, res) => {
  try {
    // Estadísticas de usuarios
    const totalUsers = await User.countDocuments();
    const adminUsers = await User.countDocuments({ role: 'admin' });
    const regularUsers = await User.countDocuments({ role: 'user' });

    // Usuarios activos en los últimos 30 días
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const activeUsers = await User.countDocuments({
      lastLogin: { $gte: thirtyDaysAgo }
    });

    // Estadísticas de tareas
    const totalTasks = await Task.countDocuments();
    const tasksThisMonth = await Task.countDocuments({
      createdAt: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      }
    });

    // Top usuarios por tareas creadas
    const topUsers = await Task.aggregate([
      {
        $group: {
          _id: '$createdBy',
          taskCount: { $sum: 1 }
        }
      },
      { $sort: { taskCount: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      {
        $unwind: '$user'
      },
      {
        $project: {
          username: '$user.username',
          email: '$user.email',
          taskCount: 1
        }
      }
    ]);

    // Crecimiento de usuarios en los últimos 6 meses
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const userGrowth = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m", date: "$createdAt" }
          },
          count: { $sum: 1 } // <--- Línea completada
        }
      },
      { $sort: { '_id': 1 } }
    ]);
    
    // Devolver la respuesta con todas las estadísticas
    res.json({
      userStats: {
        total: totalUsers,
        admin: adminUsers,
        regular: regularUsers,
        active30Days: activeUsers,
        growth: userGrowth
      },
      taskStats: {
        total: totalTasks,
        thisMonth: tasksThisMonth
      },
      topUsers
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas del sistema:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};