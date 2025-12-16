# Prompt Maestro para Generación de CRUD (Clean Architecture)


***

**PROMPT:**

Actúa como un desarrollador Senior Backend especializado en TypeScript, Node.js y Clean Architecture.

**Objetivo:** Implementar el circuito completo (Vertical Slice) para la nueva entidad **[NOMBRE_ENTIDAD]** siguiendo estrictamente los patrones del proyecto `inscribcordoba3.0`.

**Checklist de Implementación:**

1.  **Capa de Dominio (Domain):**
    *   Definir la **Entidad** en `src/domain/entities/[nombre].entity.ts` (Clase pura, sin decoradores de ORM).
    *   Definir la **Interfaz del Repositorio** en `src/domain/interfaces/I[Nombre]Repository.ts`.
    *   El constructor debe ser privado y el método create debe ser estatico.

2.  **Capa de Infraestructura (Database):**
    *   Crear el **Modelo Sequelize** en `src/infrastructure/database/models/[nombre].model.ts` (si no existe, basado en la tabla de la BD).
    *   Implementar el **Repositorio** en `src/infrastructure/repositories/sequelize-[nombre].repository.ts`.
        *   Debe implementar `I[Nombre]Repository`.
        *   Debe mapear los modelos de Sequelize a Entidades de Dominio antes de retornarlos.
        *   Debe usar `injectable()` de `tsyringe`.

3. ** Validación (Validation):**
    *   Crear el **DTO** en `src/application/dtos/[nombre].dto.ts`.
    *   Decorar el DTO con `class-validator` y `class-transformer`.
    *   Crear el **Validator** en `src/application/validators/[nombre].validator.ts`.

4.  **Capa de Aplicación (Application):**
    *   Crear el **Servicio** en `src/application/services/[nombre].service.ts`.
    *   Inyectar el repositorio usando `@inject('[Nombre]Repository')`.
    *   Métodos requeridos: `getAll`, `create` (validando duplicados), `update` (validando existencia), `getById`.

5.  **Capa de Infraestructura (HTTP):**
    *   Crear el **Controlador** en `src/infrastructure/http/controllers/[nombre].controller.ts`.
    *   Manejar `req` y `res`, llamar al servicio y usar `try/catch` o middleware de errores si corresponde.
    *   Crear las **Rutas** en `src/infrastructure/http/routes/[nombre].routes.ts`.
        *   Usar `container.resolve([Nombre]Controller)`.

6.  **Configuración (Container):**
    *   **Crucial:** Registrar la implementación del repositorio en `src/infrastructure/container/index.ts`.
        *   `container.register('[Nombre]Repository', { useClass: Sequelize[Nombre]Repository });`

7. **Test unitarios:**
    *   Crear los tests unitarios en `tests/application/services/[nombre].service.test.ts`.
   

**Requisitos de Calidad:**
*   Uso estricto de tipos (evitar `any`).
*   Manejo de errores con `AppError`.
*   Respetar la estructura de carpetas existente.

Por favor, genera el código necesario para estos pasos o indícame qué archivos editar.
