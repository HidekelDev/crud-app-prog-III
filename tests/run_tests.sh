#!/bin/bash

# CRUD App - Run Tests Script
# Ejecuta las pruebas Selenium automáticamente

echo "🧪 CRUD App - Ejecutando Suite de Pruebas Selenium"
echo "=================================================="
echo ""

# Verificar que la app está corriendo
echo "📡 Verificando que la aplicación está corriendo..."
if ! curl -s http://localhost:3000 > /dev/null; then
    echo "❌ Error: La aplicación no está corriendo"
    echo ""
    echo "Por favor, en otra terminal ejecuta:"
    echo "  cd /Users/admin/crud_app"
    echo "  npm start"
    echo ""
    exit 1
fi
echo "✅ Aplicación detectada en http://localhost:3000"
echo ""

# Crear directorios
mkdir -p test_results
mkdir -p screenshots

# Ejecutar pruebas
echo "🚀 Iniciando pruebas..."
echo ""
python3 -m pytest test_crud_selenium.py -v --tb=short 2>/dev/null || python3 test_crud_selenium.py -v

echo ""
echo "=================================================="
echo "✅ Pruebas completadas!"
echo "=================================================="
echo ""
echo "📊 Resultados:"
echo "  - Reportes: ../test_results/"
echo "  - Screenshots: ../screenshots/"
echo ""
echo "📋 Próximos pasos:"
echo "  1. Revisar resultados en test_results/"
echo "  2. Ver screenshots en screenshots/"
echo "  3. Actualizar Jira con los resultados"
echo "  4. Grabar video demostrativo"
echo ""
