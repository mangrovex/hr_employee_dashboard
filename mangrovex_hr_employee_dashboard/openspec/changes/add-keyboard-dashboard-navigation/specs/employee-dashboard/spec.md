## ADDED Requirements

### Requirement: Navegación por teclado de elementos interactivos

El dashboard MUST permitir que las acciones disponibles mediante clic en filas de departamentos y empleados también estén disponibles mediante teclado.

#### Scenario: COMP-001 Filtrar un departamento con teclado

- **WHEN** una fila de departamento tiene el foco y el usuario presiona Enter o espacio
- **THEN** el dashboard aplica o retira el filtro del departamento
- **AND** evita el desplazamiento de página producido por la barra espaciadora

#### Scenario: COMP-002 Abrir un empleado con teclado

- **WHEN** una fila de empleado tiene el foco y el usuario presiona Enter o espacio
- **THEN** el dashboard abre el formulario del empleado correspondiente

#### Scenario: COMP-003 Mostrar foco visible

- **WHEN** una fila interactiva recibe foco mediante teclado
- **THEN** el dashboard MUST mostrar un indicador de foco claramente visible
