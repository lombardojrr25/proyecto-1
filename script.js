// Script sencillo de JavaScript enlazado con HTML

document.addEventListener('DOMContentLoaded', function() {
    const saludo = document.getElementById('saludo');
    if (saludo) {
        saludo.textContent = '¡Texto cambiado con JavaScript!';
    }

    const boton = document.getElementById('boton-saludo');
    if (boton) {
        boton.addEventListener('click', function() {
            alert('¡Hola desde JavaScript!');
        });
    }
});
