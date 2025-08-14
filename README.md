# 📋 Task Management API

Una API REST completa para gestión de tareas con autenticación JWT, roles de usuario, búsqueda avanzada y documentación completa. Desarrollada con Node.js, Express y MongoDB.

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Express](https://img.shields.io/badge/Express-4.18+-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-6.0+-green)
![Docker](https://img.shields.io/badge/Docker-ready-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Características

- ✅ **Autenticación JWT** completa con refresh tokens
- 👥 **Sistema de roles** (usuario/administrador)
- 📝 **CRUD completo** de tareas
- 🔍 **Búsqueda avanzada** con filtros múltiples
- 💬 **Sistema de comentarios** en tareas
- 📊 **Dashboard con estadísticas** en tiempo real
- 🔒 **Seguridad robusta** con rate limiting y validaciones
- 🐳 **Dockerización completa** con Docker Compose
- 📚 **Documentación de API** con Swagger
- 🧪 **Testing completo** con Jest
- 📈 **Monitoreo** con métricas y logs

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación segura

### Seguridad
- **Helmet** - Headers de seguridad
- **CORS** - Política de origen cruzado
- **Rate Limiting** - Protección contra abuso
- **bcryptjs** - Hashing de contraseñas
- **express-validator** - Validación de datos

### DevOps
- **Docker** - Contenedorización
- **Docker Compose** - Orquestación
- **Redis** - Cache y sesiones
- **Nginx** - Reverse proxy

## 📋 Requisitos Previos

- Node.js 16+ 
- MongoDB 6.0+
- Docker y Docker Compose (opcional)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/task-management-api.git
cd task-management-api
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

### 4. Iniciar MongoDB
```bash
# Opción 1: MongoDB local
mongod

# Opción 2: Docker
docker run -d -p 27017:27017 --name mongodb mongo:6.0
```

### 5. Ejecutar la aplicación
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 🐳 Ejecución con Docker

### Desarrollo completo
```bash
# Levantar todos los servicios
docker-compose --profile development up

# Solo servicios básicos
docker-compose up app mongo redis
```

### Producción
```bash
docker-compose --profile production up -d
```

### Comandos útiles
```bash
# Ver logs
docker-compose logs -f app

# Ejecutar comandos en el contenedor
docker-compose exec app npm test

# Parar servicios
docker-compose down
```

## 📚 Documentación de API

### Endpoints principales

#### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/profile` - Obtener perfil
- `PUT /api/auth/profile` - Actualizar perfil
- `PUT /api/auth/change-password` - Cambiar contraseña

#### Tareas
- `GET /api/tasks` - Listar tareas con filtros
- `POST /api/tasks` - Crear tarea
- `GET /api/tasks/:id` - Obtener tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea
- `POST /api/tasks/:id/comments` - Agregar comentario
- `GET /api/tasks/search?q=término` - Buscar tareas
- `GET /api/tasks/stats` - Estadísticas

#### Usuarios (Admin)
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Desactivar usuario
- `GET /api/users/stats` - Estadísticas de usuarios

### Ejemplo de uso

#### Registro de usuario
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Pérez",
    "email": "juan@ejemplo.com",
    "password": "MiPassword123"
  }'
```

#### Crear tarea
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer tu-jwt-token" \
  -d '{
    "title": "Completar proyecto",
    "description": "Finalizar la API de gestión de tareas",
    "priority": "high",
    "category": "work",
    "dueDate": "2024-12-31T23:59:59.000Z",
    "tags": ["api", "nodejs", "proyecto"]
  }'
```

#### Buscar tareas
```bash
curl "http://localhost:3000/api/tasks?status=pending&priority=high&page=1&limit=10" \
  -H "Authorization: Bearer tu-jwt-token"
```

## 🧪 Testing

```bash
# Ejecutar todos los tests
npm test

# Tests con coverage
npm run test:coverage

# Tests en modo CI
npm run test:ci
```

### Estructura de tests
```
tests/
├── auth.test.js         # Tests de autenticación
├── tasks.test.js        # Tests de tareas
├── users.test.js        # Tests de usuarios
├── middleware.test.js   # Tests de middleware
└── setup.js            # Configuración de tests
```

## 📊 Monitoreo y Métricas

### Health Check
```bash
curl http://localhost:3000/health
```

### Métricas disponibles
- Tiempo de respuesta promedio
- Número de requests por minuto
- Errores por endpoint
- Usuarios activos
- Tareas por estado

### Logs estructurados
```bash
# Ver logs en desarrollo
npm run dev

# Ver logs de Docker
docker-compose logs -f app
```

## 🔒 Seguridad

### Características implementadas
- ✅ Autenticación JWT con expiración
- ✅ Hashing seguro de contraseñas (bcrypt)
- ✅ Rate limiting por IP
- ✅ Validación exhaustiva de datos
- ✅ Headers de seguridad (Helmet)
- ✅ Sanitización de queries
- ✅ Protección CORS configurada

### Mejores prácticas
- Uso de variables de entorno para secretos
- Validación en frontend y backend
- Principio de menor privilegio en roles
- Logs de seguridad para auditoría

## 📈 Performance

### Optimizaciones implementadas
- ✅ Índices de base de datos optimizados
- ✅ Paginación en todas las listas
- ✅ Poblado selectivo de referencias
- ✅ Cache con Redis para sesiones
- ✅ Compresión de respuestas

### Métricas objetivo
- Tiempo de respuesta < 200ms (p95)
- Throughput > 1000 req/min
- Uptime > 99.9%

## 🔧 Configuración Avanzada

### Variables de entorno

```bash
# Servidor
NODE_ENV=production
PORT=3000

# Base de datos
MONGODB_URI=mongodb://localhost:27017/taskmanagement

# JWT
JWT_SECRET=tu-super-secreto-jwt
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=tu-secreto-refresh

# Redis (opcional)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Email (opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASSWORD=tu-password
```

### Configuración de producción

#### Nginx (reverse proxy)
```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de código
- ESLint para linting
- Prettier para formateo
- Conventional Commits
- Tests obligatorios para nuevas features

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu Perfil](https://linkedin.com/in/tu-perfil)
- Email: tu.email@ejemplo.com

## 🙏 Agradecimientos

- [Express.js](https://expressjs.com/) por el framework web
- [MongoDB](https://www.mongodb.com/) por la base de datos
- [JWT.io](https://jwt.io/) por la autenticación
- [Docker](https://www.docker.com/) por la contenedorización

---

⭐ ¡Si este proyecto te ayudó, dale una estrella en GitHub!