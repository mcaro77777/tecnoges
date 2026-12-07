---
name: frontend-app-builder
description: Diseña, rediseña e implementa sitios web e interfaces con identidad visual, componentes de referencia de 21st.dev, adaptación al stack existente y verificación en escritorio y móvil. Úsalo para portadas, landings, demos de producto y mejoras visuales con movimiento.
---

# Frontend App Builder

Define una dirección visual antes de tocar el código. Describe qué debe comprender y hacer la persona en el primer vistazo, qué elemento visual concentra la atención y cómo la sección siguiente demuestra la promesa del hero.

## Decide el alcance

- Lee la página, estilos, componentes y recursos existentes. Identifica los recorridos principales y los elementos de marca que el usuario ya aprobó.
- Si pide ideas, presenta hasta dos direcciones concretas con hero y primera sección en escritorio y móvil. Explica cómo cambia la composición y qué interacción aporta cada opción. Espera a que el usuario elija antes de cambiar el sitio.
- Si ya eligió, implementa esa dirección en el stack del proyecto. Si solicita una corrección puntual, conserva la composición y las interacciones aprobadas y limita la edición a esa corrección.

## Toma referencias de 21st.dev

Busca hasta tres patrones que resuelvan necesidades distintas. Úsalos para definir composición, narrativa o movimiento. Adapta tipografía, paleta, espaciado y ritmo a la marca. Registra el enlace exacto de cada referencia y qué tomaste de ella. Si reutilizas código o recursos, comprueba la licencia y la compatibilidad antes de incorporarlos.

- [Biblioteca de componentes](https://21st.dev/community/components). Busca `animated hero`, `scroll expansion` o `feature panel`.
- [Scroll media expansion hero](https://21st.dev/@arunachalam/components/scroll-expansion-hero). Referencia para dar continuidad entre un video y la siguiente etapa de una demostración.
- [Features With Panel](https://21st.dev/@scrollxui/components/features-with-panel). Referencia para sincronizar un selector con la captura o video de producto.
- [Feature with image](https://21st.dev/@tommyjepsen/components/feature-with-image). Referencia para una sección editorial con texto, imagen y una acción.
- [Integración opcional de 21st con Claude](https://21st.dev/mcp). El catálogo web basta para revisar referencias cuando MCP no está configurado.

## Lleva el diseño al sitio

- Conserva los activos propios, las rutas y los comportamientos que la tarea no cambia. Si el sitio es HTML, CSS y JavaScript, traduce el patrón a ese stack. Incorpora una dependencia solo cuando la solución la necesite.
- Diseña el contenido móvil como una composición propia. Mantén titular, acciones, medios y subtítulos en un orden claro, con espacio suficiente para tocar los controles.
- Vincula el movimiento con una acción o una transición que ayude a entender la página. Si el video habla, activa el audio a petición de la persona y ofrece controles y subtítulos. Si una transición lleva de un video a una demo, respeta la preferencia de movimiento reducido y ofrece acceso directo a la demo.
- Para un cambio de paleta, revisa juntos fondo, texto, acentos, estados de foco y hover, marcos y controles. Aplica los filtros al fondo decorativo de forma localizada para mantener los colores de retratos y capturas de producto.

## Comprueba la experiencia

Ejecuta la compilación del proyecto. Revisa en un navegador al menos un teléfono compacto, un escritorio y los estados que cambiaste. Prueba las acciones reales, el foco del teclado y el movimiento reducido cuando corresponda. Entrega capturas o una vista ejecutable si el usuario necesita evaluar el diseño. Cuando te pidan publicar, verifica de forma independiente el estado de Git y la versión que sirve el dominio.

Flujo adaptado del [Frontend App Builder de OpenAI](https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) y de la implementación de Tecnoges.