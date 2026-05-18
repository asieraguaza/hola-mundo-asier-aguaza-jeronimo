# Especificación del Proyecto: Hola Mundo Personalizado

## Introducción
Este documento define el comportamiento esperado para la aplicación web "Hola Mundo".

## Requisitos Funcionales
* RF-1: La aplicación debe mostrar un saludo inicial al cargarse.
* RF-2: La aplicación debe permitir al usuario introducir un nombre mediante un campo de texto.
* RF-3: La aplicación debe mostrar un saludo personalizado al hacer clic en un botón.
* RF-4: Si el campo de texto está vacío, la aplicación debe mostrar el saludo inicial por defecto.

## Casos de Uso
### Caso de Uso 1: Saludo inicial
1. El usuario entra en la aplicación.
2. La aplicación responde mostrando el texto "Hola Mundo".

### Caso de Uso 2: Saludo personalizado
1. El usuario entra en la aplicación.
2. El usuario escribe su nombre (ej. "Ana") en el campo de texto.
3. El usuario pulsa el botón de saludar.
4. La aplicación responde mostrando el texto "Hola, Ana".

### Caso de Uso 3: Campo vacío
1. El usuario limpia el campo de texto o lo deja vacío.
2. El usuario pulsa el botón de saludar.
3. La aplicación responde mostrando el texto "Hola Mundo".

## Criterios de Aceptación
* CA-1: Al cargar la aplicación debe verse el texto "Hola Mundo".
* CA-2: Si el usuario introduce "Ana" y pulsa el botón, debe mostrarse "Hola, Ana".
* CA-3: Si el campo está vacío y el usuario pulsa el botón, debe seguir mostrándose "Hola Mundo".