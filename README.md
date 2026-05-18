# Hola Mundo - AI Driven Programming

## Descripción
Esta aplicación es un proyecto web sencillo ("Hola Mundo" personalizado) desarrollado bajo una metodología guiada por Inteligencia Artificial y gestionado paso a paso mediante Git. Permite mostrar un saludo inicial, introducir un nombre para personalizarlo y restablecer la interfaz mediante un botón de limpieza.

## Instalación y Ejecución
Para instalar las dependencias de testing (Jest y JSDOM) en tu entorno local, abre la terminal en la raíz del proyecto y ejecuta:

```bash
npm install

```

Para lanzar la suite de pruebas automáticas y verificar los criterios de aceptación:

```bash
npm test

```

## Estructura del Proyecto

El repositorio está organizado siguiendo la estructura mínima requerida para la práctica:

* `src/`: Código fuente de la aplicación (`index.html` y `app.js`).
* `tests/`: Pruebas automatizadas de la aplicación (`app.test.js`).
* `SPEC.md`: Especificación técnica con los requisitos funcionales, casos de uso y criterios de aceptación.
* `README.md`: Documentación general del proyecto y memoria del uso de la IA.

---

## Uso de IA

### 1. Herramienta utilizada

* **Asistente IA:** Gemini (Google).

### 2. Prompts principales empleados

* **Diseño e inicialización:** *"Ayúdame a realizar la práctica paso a paso basándonos en el PDF de la asignatura."*
* **Generación de pruebas:** *"Genera los tests unitarios/integración en Jest que simulen el comportamiento del DOM basándose en el archivo SPEC.md."*
* **Resolución de problemas de sintaxis:** *"Tengo un fallo de sintaxis en app.js en la función del botón de limpiar, ¿cómo se soluciona?"*

### 3. Código y Tests generados por la IA

* **Pruebas (`tests/app.test.js`):** La IA estructuró los casos de prueba simulando el entorno del navegador mediante `jsdom` y utilizando las funciones globales de Jest (`describe`, `test`, `expect`), traduciendo directamente los criterios de aceptación técnicos a código funcional verificable.
* **Lógica de la aplicación (`src/app.js`):** Generó manejadores de eventos tradicionales basados en el DOM (`document.getElementById` y `addEventListener`) para capturar el texto introducido por el usuario, modificar dinámicamente los elementos de la interfaz y controlar las condiciones de campo vacío.

### 4. Errores detectados y correcciones realizadas

* **Error de ID (Provocado intencionadamente):** El entorno de pruebas arrojaba un error de tipo `null` al intentar leer la propiedad `.textContent` porque los tests buscaban el identificador `#mensaje-saludo`, mientras que el archivo HTML utilizaba `#resultado-saludo`. Se corrigió modificando el archivo de pruebas para que apuntara de manera idéntica al identificador del DOM real.
* **Error de sintaxis en JavaScript:** Durante el desarrollo de la mejora, la aplicación dejó de funcionar debido a la falta de un paréntesis de cierre en la llamada a `document.getElementById('resultado-saludo')` justo antes de acceder a la propiedad `.textContent`. Tras identificar la línea afectada gracias al analizador estático de VS Code, se aplicó la corrección de sintaxis cerrando correctamente el método.

### 5. Decisiones tomadas por el alumno

* **Entorno de ejecución ágil:** Se prefirió utilizar JavaScript nativo en combinación con Jest y `jest-environment-jsdom` en lugar de arquitecturas basadas en frameworks pesados o herramientas e2e más complejas. Esto agilizó la ejecución local de las pruebas y mantuvo la base del código limpia y enfocada en los requisitos solicitados.
* **Flujo iterativo guiado:** Se decidió de forma consciente incorporar y documentar los fallos en etapas tempranas para asimilar cómo el software guiado por pruebas (TDD) asiste al desarrollador a detectar regresiones o problemas de integración de manera inmediata antes de realizar un despliegue.

```

```