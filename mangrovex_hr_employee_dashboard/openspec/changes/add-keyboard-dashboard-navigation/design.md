# Diseño

## Contexto

El dashboard es un componente OWL 3. Las filas de departamento filtran datos y las filas de empleado abren el formulario correspondiente.

## Decisiones

### D1. Semántica y foco

Se conservará la estructura visual y se añadirá `role="button"` y `tabindex="0"` a los elementos interactivos.

### D2. Activación

Los manejadores de `keydown` aceptarán Enter y espacio, impedirán la acción predeterminada y reutilizarán las funciones que ya atienden el clic.

### D3. Foco visible

Se usará `:focus-visible` con contorno verde manglar y separación suficiente para distinguir el elemento enfocado.

## Seguridad y datos

No hay cambios de seguridad, ORM, modelos ni persistencia.

