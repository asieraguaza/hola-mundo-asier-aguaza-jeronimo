// Esperamos a que el DOM esté completamente cargado para asignar los eventos
document.getElementById('saludar-btn').addEventListener('click', () => {
    const nombre = document.getElementById('nombre-input').value.trim();
    const resultado = document.getElementById('resultado-saludo');
    
    if (nombre === '') {
        resultado.textContent = 'Hola Mundo';
    } else {
        resultado.textContent = `Hola, ${nombre}`;
    }
});