

// Set para almacenar secciones visitadas (evita duplicados)
const seccionesVisitadas = new Set();

// Map para mapear IDs de sección con sus datos (sin servicios)
const datosSeccion = new Map([
    ['inicio', {
        titulo: 'RM Solución',
        contenido: 'inicio'
    }],
    ['quienes-somos', {
        titulo: '¿Quiénes somos?',
        contenido: 'quienes-somos'
    }],
    ['contacto', {
        titulo: 'Contáctanos',
        contenido: 'contacto'
    }],
    ['ubicacion', {
        titulo: 'Nuestra Ubicación',
        contenido: 'ubicacion'
    }]
]);

// Array de elementos de navegación (sin servicios)
const elementosNavegacion = [
    { id: 'inicio', texto: 'Inicio' },
    { id: 'quienes-somos', texto: '¿Quiénes somos?' },
    { id: 'contacto', texto: 'Contacto' },
    { id: 'ubicacion', texto: 'Ubicación' }
];

// Array de servicios disponibles (eliminado porque ya no hay sección de servicios)
// const serviciosDisponibles = [ ... ];

// Array de accesorios disponibles (eliminado porque ya no hay sección de servicios)

// Sección actual (variable global para control de estado)
let seccionActual = 'inicio';

/**
 * Función principal que inicializa la aplicación
 * Se ejecuta cuando el DOM está completamente cargado
 */
// La función de inicialización queda vacía porque se elimina toda manipulación del DOM
function inicializarAplicacion() {
    // DOM manipulación eliminada
}

/**
 * Genera el header de la página dinámicamente
 */
// Función vacía, DOM eliminado
function generarHeader() {}

/**
 * Genera la barra de navegación dinámicamente usando bucles
 */
// Función vacía, DOM eliminado
function generarNavegacion() {}

/**
 * Cambia la sección activa y actualiza el contenido
 * @param {string} nuevaSeccion - ID de la nueva sección a mostrar
 */
// Función vacía, DOM eliminado
function cambiarSeccion(nuevaSeccion) {}

/**
 * Función wrapper para mostrar sección (usada en inicialización)
 */
// Función vacía, DOM eliminado
function mostrarSeccion(seccion) {}

/**
 * Muestra la sección de inicio
 */
// Función vacía, DOM eliminado
function mostrarInicio() {}

/**
 * Muestra la sección "¿Quiénes somos?"
 */
// Función vacía, DOM eliminado
function mostrarQuienesSomos() {}



/**
 * Muestra la sección de contacto con formulario dinámico
 */
// Función vacía, DOM eliminado
function mostrarContacto() {}



/**
 * Maneja el envío del formulario de contacto
 * @param {Event} e - Evento de envío del formulario
 */
function manejarEnvioFormulario(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(e.target);
    const datosFormulario = Object.fromEntries(formData);
    
    // Validar campos usando estructuras condicionales
    if (validarFormulario(datosFormulario)) {
        // Simular envío exitoso
        mostrarMensajeExito();
        e.target.reset(); // Limpiar formulario
    } else {
        mostrarMensajeError();
    }
}

/**
 * Valida los datos del formulario
 * @param {Object} datos - Datos del formulario
 * @returns {boolean} true si es válido, false si no
 */
function validarFormulario(datos) {
    // Usar if/else para validación
    if (!datos.nombre || datos.nombre.trim().length < 2) {
        alert('El nombre debe tener al menos 2 caracteres');
        return false;
    }
    
    if (!datos.email || !datos.email.includes('@')) {
        alert('Por favor ingresa un email válido');
        return false;
    }
    
    if (!datos.mensaje || datos.mensaje.trim().length < 10) {
        alert('El mensaje debe tener al menos 10 caracteres');
        return false;
    }
    
    return true;
}

/**
 * Muestra mensaje de éxito
 */
function mostrarMensajeExito() {
    alert('¡Mensaje enviado exitosamente! Nos pondremos en contacto contigo pronto.');
}

/**
 * Muestra mensaje de error
 */
function mostrarMensajeError() {
    alert('Por favor completa todos los campos requeridos correctamente.');
}

/**
 * Muestra la sección de ubicación
 */
// Función vacía, DOM eliminado
function mostrarUbicacion() {}

/**
 * Función de utilidad para logging con timestamp
 * @param {string} mensaje - Mensaje a registrar
 */
function log(mensaje) {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}] ${mensaje}`);
}

/**
 * Event listener principal - se ejecuta cuando el DOM está listo
 */


/**
 * Función adicional para demostrar uso de Map
 * Obtiene información de una sección específica
 * @param {string} idSeccion - ID de la sección
 * @returns {Object|null} Datos de la sección o null si no existe
 */
function obtenerInfoSeccion(idSeccion) {
    // Usar el Map para obtener información
    if (datosSeccion.has(idSeccion)) {
        return datosSeccion.get(idSeccion);
    }
    return null;
}

/**
 * Función para mostrar resumen de navegación (usando Set y Map)
 */
function mostrarResumenNavegacion() {
    console.log('=== RESUMEN DE NAVEGACIÓN ===');
    console.log(`Total de secciones disponibles: ${datosSeccion.size}`);
    console.log(`Secciones visitadas: ${seccionesVisitadas.size}`);
    console.log('Detalle de secciones visitadas:');
    
    // Iterar sobre el Set usando for...of
    for (const seccion of seccionesVisitadas) {
        const info = obtenerInfoSeccion(seccion);
        if (info) {
            console.log(`- ${info.titulo} (${seccion})`);
        }
    }
}

// Exponer función global para testing/debugging
window.mostrarResumenNavegacion = mostrarResumenNavegacion;