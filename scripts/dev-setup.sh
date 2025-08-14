#!/bin/bash

echo "🚀 Configurando entorno de desarrollo para Task Management API..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para imprimir mensajes
print_step() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Verificar Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js no está instalado. Por favor instala Node.js 16+ desde https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | sed 's/v//')
REQUIRED_VERSION="16.0.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    print_error "Node.js versión $NODE_VERSION detectada. Se requiere versión 16.0.0 o superior."
    exit 1
fi

print_step "Node.js versión $NODE_VERSION detectada"

# Verificar MongoDB
if ! command -v mongod &> /dev/null; then
    print_warning "MongoDB no está instalado localmente. Puedes usar Docker o instalar MongoDB desde https://www.mongodb.com/"
fi

# Instalar dependencias
print_step "Instalando dependencias..."
npm install

# Crear archivo .env si no existe
if [ ! -f .env ]; then
    print_step "Creando archivo .env..."
    cp .env.example .env
    print_warning "Por favor edita el archivo .env con tus configuraciones"
else
    print_warning "El archivo .env ya existe"
fi

# Crear directorios necesarios
print_step "Creando directorios..."
mkdir -p logs uploads temp

# Verificar Docker (opcional)
if command -v docker &> /dev/null; then
    print_step "Docker detectado - puedes usar 'npm run compose:up' para levantar servicios"
else
    print_warning "Docker no detectado - instala Docker para usar contenedores"
fi

echo ""
echo "🎉 ¡Configuración completada!"
echo ""
echo "📋 Próximos pasos:"
echo "1. Edita el archivo .env con tus configuraciones"
echo "2. Inicia MongoDB (local o Docker)"
echo "3. Ejecuta 'npm run dev' para iniciar el servidor"
echo "4. Ve a http://localhost:3000/health para verificar"
echo ""
echo "🐳 Para usar Docker:"
echo "   docker-compose up"
echo ""
echo "🧪 Para ejecutar tests:"
echo "   npm test"
echo ""
echo "📚 Documentación: README.md"