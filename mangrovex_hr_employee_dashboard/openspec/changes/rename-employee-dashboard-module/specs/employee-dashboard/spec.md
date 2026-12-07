## ADDED Requirements

### Requirement: Employee Dashboard module identity

The Employee Dashboard addon for Odoo 20 MUST use the technical name `mangrovex_hr_employee_dashboard` and retain the visible name Employee Dashboard.

#### Scenario: COMP-004 Cargar el panel con el identificador de Mangrovex

- **WHEN** Odoo descubre el addon y abre su acción de cliente
- **THEN** el manifiesto resuelve los recursos del addon renombrado
- **AND** la etiqueta de la acción y la plantilla OWL coinciden con sus referencias en JavaScript.
