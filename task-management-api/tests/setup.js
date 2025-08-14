const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod;

// Configuración antes de todos los tests
beforeAll(async () => {
  // Crear servidor MongoDB en memoria
  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  // Conectar a la base de datos de prueba
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

// Limpiar después de cada test
afterEach(async () => {
  const collections = mongoose.connection.collections;
  
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany({});
  }
});

// Cerrar conexión después de todos los tests
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongod.stop();
});

// Configuración global de timeouts
jest.setTimeout(30000);