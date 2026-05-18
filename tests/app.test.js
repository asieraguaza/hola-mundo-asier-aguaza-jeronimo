const fs = require('fs');
const path = require('path');

// Cargamos el archivo HTML antes de cada prueba para simular el navegador
const html = fs.readFileSync(path.resolve(__dirname, '../src/index.html'), 'utf8');

describe('Pruebas funcionales de la aplicación Hola Mundo', () => {
    beforeEach(() => {
        document.documentElement.innerHTML = html.toString();
        // Aislamos los módulos para que el script de JS se recargue limpiamente en cada test
        jest.isolateModules(() => {
            require('../src/app.js');
        });
    });

    test('RF-1: Debe mostrar el saludo inicial Hola Mundo', () => {
        // ERROR INTENCIONAL: Buscamos 'resultado-saludo', pero en el HTML se llamará de otra forma
        const saludoElement = document.getElementById('resultado-saludo');
        expect(saludoElement.textContent).toBe('Hola Mundo');
    });

    test('RF-3: Debe mostrar un saludo personalizado al introducir un nombre', () => {
        const input = document.getElementById('nombre-input');
        const boton = document.getElementById('saludar-btn');
        
        input.value = 'Ana';
        boton.click(); // Simulamos el clic del usuario
        
        // ERROR INTENCIONAL: Mismo ID erróneo
        const saludoElement = document.getElementById('resultado-saludo');
        expect(saludoElement.textContent).toBe('Hola, Ana');
    });

    test('RF-5: Debe limpiar el input y restablecer el saludo al pulsar el botón limpiar', () => {
        const input = document.getElementById('nombre-input');
        const botonSaludar = document.getElementById('saludar-btn');
        const botonLimpiar = document.getElementById('limpiar-btn');
        const saludoElement = document.getElementById('resultado-saludo');

        // 1. Simulamos que primero escribimos y saludamos
        input.value = 'Carlos';
        botonSaludar.click();
        expect(saludoElement.textContent).toBe('Hola, Carlos');

        // 2. Simulamos pulsar el botón de limpiar
        botonLimpiar.click();

        // 3. Comprobamos los criterios de aceptación
        expect(input.value).toBe(''); // Input vacío
        expect(saludoElement.textContent).toBe('Hola Mundo'); // Saludo restablecido
    });
});