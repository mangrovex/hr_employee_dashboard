# Propuesta: navegación por teclado en el dashboard

## Problema y valor

Las filas interactivas de departamentos y empleados solo responden al ratón. El dashboard debe ofrecer las mismas acciones a personas que navegan con teclado.

## Debe existir

Sí. El comportamiento implementa accesibilidad básica equivalente para los controles interactivos existentes.

## Qué cambia

- Las filas interactivas podrán recibir foco.
- Enter y espacio ejecutarán la misma acción que un clic.
- El foco de teclado tendrá un indicador visible con contraste suficiente.

## Fuera de alcance

- Cambios en datos, modelos, permisos o navegación general de Odoo.
- Rediseño adicional del dashboard.

## Riesgos

- Evitar dobles activaciones o desplazamiento de página al usar espacio.

