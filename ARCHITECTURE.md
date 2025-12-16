# MANIFIESTO DE ARQUITECTURA: Backend Node.js (Clean Architecture & DDD)

Este documento es la **Fuente Única de Verdad (Single Source of Truth)** para el desarrollo de este proyecto.
**INSTRUCCIÓN PARA EL AGENTE DE IA:** Lee este archivo completamente antes de generar cualquier línea de código. Debes respetar estrictamente la estructura, convenciones y reglas aquí descritas.

---

## 1. TECH STACK (TECNOLOGÍAS)
* **Lenguaje:** TypeScript (Strict Mode).
* **Runtime:** Node.js.
* **Web Framework:** Express.js.
* **ORM:** Sequelize (MySQL).
* **Inyección de Dependencias (DI):** `tsyringe` (Contenedor IoC).
* **Validación:** `class-validator` y `class-transformer`.
* **Testing:** Jest + Supertest.

---

## 2. CODING STANDARDS (ESTÁNDARES DE CÓDIGO)

### A. Idioma y Formato
> **REGLA:** Todo el **CÓDIGO** (nombres de variables, clases, comentarios internos) debe estar en **INGLÉS**. Las **EXPLICACIONES** al usuario deben estar en **ESPAÑOL**.

1.  **Clases/Interfaces:** `PascalCase` (e.g., `OrderService`, `IUserRepository`).
2.  **Variables/Métodos:** `camelCase` (e.g., `calculateTotal`, `isActive`).
3.  **Constantes/Enums:** `UPPER_SNAKE_CASE` (e.g., `MAX_RETRIES`, `ORDER_STATUS`).
4.  **Archivos:** `camelCase` o `kebab-case` (mantener consistencia: `order.service.ts`).
5.  **Booleans:** Usar prefijos `is`, `has`, `should`, `can` (e.g., `isPaid`).

### B. TypeScript Strictness
1.  **NO `any`:** Prohibido. Usar tipos estrictos, Generics o `unknown` con validación.
2.  **Retornos Explícitos:** Todo método público **DEBE** declarar su tipo de retorno.
    * *Bien:* `async execute(): Promise<void> { ... }`
3.  **Modificadores de Acceso:** Usar siempre `private`, `protected`, `public` y `readonly`.

### C. Estilo (Code Style)
1.  **Early Returns:** Evitar `else`. Validar y retornar/lanzar error lo antes posible.
2.  **Async/Await:** Obligatorio. No usar `.then()`.
3.  **Inyección:** Siempre en el constructor usando `private readonly`.

---

## 3. ESTRUCTURA DE DIRECTORIOS (FILE TREE)

El proyecto debe seguir esta jerarquía. Las dependencias fluyen **hacia adentro** (Domain no depende de nada).

```text
/
├── .env                       # Variables de entorno (Único lugar físico)
├── src/
│   ├── domain/                # 🛡️ CAPA 1: Reglas de Negocio (Puro TS)
│   │   ├── entities/          # Clases con lógica, constructor privado y getters
│   │   ├── value-objects/     # Objetos inmutables (Email, Price)
│   │   ├── interfaces/        # Contratos (IOrderRepository, ILogger)
│   │   └── errors/            # Excepciones de Dominio (AppError)
│   │
│   ├── application/           # 🧠 CAPA 2: Casos de Uso
│   │   ├── dtos/              # Data Transfer Objects (Input/Output)
│   │   └── services/          # Orquestadores (Logica de aplicación)
│   │
│   ├── infrastructure/        # 🔌 CAPA 3: Implementación y Adaptadores
│   │   ├── config/            # Adaptador para leer process.env
│   │   ├── container/         # Registro de dependencias (tsyringe)
│   │   ├── database/          # Acceso a Datos
│   │   │   ├── models/        # Modelos de Sequelize ("Tontos")
│   │   │   └── sequelize.ts   # Conexión a BD
│   │   ├── repositories/      # Implementación de interfaces (Sequelize impl)
│   │   └── http/              # Capa Web
│   │       ├── controllers/   # Reciben Request -> Llaman Servicio
│   │       ├── middlewares/   # Error Handler, Validation Pipe
│   │       └── routes/        # Definición de rutas y resolución de DI
│   │
│   └── main.ts                # Entry Point (Composition Root)
|__tests/
  ├── application/             # Pruebas de casos de uso y servicios
  
4. REGLAS DE ARQUITECTURA (THE LAWS)
Capa de Dominio (src/domain)
OBJETIVO: Modelar el negocio.

NEVER: Importar librerías de infraestructura (Sequelize, Express) aquí.

MUST: Las Entidades deben tener constructores private. Usar Factory Methods estáticos (create, restore).

MUST: La lógica de validación de negocio (ej: "No vender sin stock") vive aquí dentro.

Capa de Aplicación (src/application)
OBJETIVO: Orquestar el flujo de datos.

MUST: Los Servicios reciben Interfaces (IOrderRepository) en el constructor, NUNCA implementaciones.

MUST: Usar DTOs decorados con class-validator para recibir datos.

MUST: Mapear: DTO -> Entidad de Dominio -> Ejecutar Lógica -> Persistir.

Capa de Infraestructura (src/infrastructure)
OBJETIVO: Hablar con el mundo exterior.

MUST: Usar el patrón Repository para separar Sequelize del Dominio.

MUST: Usar un adaptador de configuración (src/infrastructure/config) para leer variables de entorno. No usar process.env disperso.

MUST: Registrar todas las dependencias en el contenedor de tsyringe.

6. CONTEXTO DE DATOS (ESQUEMA SQL)

Usa el siguiente DDL como la Verdad Absoluta para generar Modelos, Entidades y DTOs. Respeta los tipos, constraints (NOT NULL, UNIQUE) y relaciones.


-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: bd_icba_local
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `areas`
--

DROP TABLE IF EXISTS `areas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `areas` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(250) NOT NULL,
  `ministerio` varchar(15) NOT NULL,
  `esVigente` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`cod`),
  KEY `FK_Areas_Ministerio` (`ministerio`),
  CONSTRAINT `areas_ibfk_1` FOREIGN KEY (`ministerio`) REFERENCES `ministerios` (`cod`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


--
-- Table structure for table `areas_asignadas_usuario`
--

DROP TABLE IF EXISTS `areas_asignadas_usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `areas_asignadas_usuario` (
  `usuario` varchar(11) NOT NULL,
  `area` varchar(15) NOT NULL,
  `comentario` varchar(250) DEFAULT 'Sin comentarios',
  PRIMARY KEY (`usuario`,`area`),
  KEY `FK_areas_asignadas_usuario_area_idx` (`area`),
  CONSTRAINT `FK_areas_asignadas_usuario` FOREIGN KEY (`usuario`) REFERENCES `usuarios` (`cuil`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `FK_areas_asignadas_usuario_area` FOREIGN KEY (`area`) REFERENCES `areas` (`cod`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `areas_tematicas`
--

DROP TABLE IF EXISTS `areas_tematicas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `areas_tematicas` (
  `cod` varchar(15) NOT NULL,
  `descripcion` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_asistencias`
--

DROP TABLE IF EXISTS `asistencia_asistencias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_asistencias` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cuil` varchar(11) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  `id_evento` int NOT NULL,
  `fecha` date NOT NULL,
  `estado_asistencia` tinyint DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_asistencia_asistencias` (`id_evento`,`cuil`,`fecha`),
  KEY `fk_asistencia_asistencias_dias_evento` (`id_evento`,`fecha`),
  CONSTRAINT `fk_asistencia_asistencias_dias_evento` FOREIGN KEY (`id_evento`, `fecha`) REFERENCES `asistencia_dias_evento` (`id_evento`, `fecha`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `fk_asistencia_inscriptos` FOREIGN KEY (`id_evento`, `cuil`) REFERENCES `asistencia_inscripciones` (`id_evento`, `cuil`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=3963 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_cursos`
--

DROP TABLE IF EXISTS `asistencia_cursos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_cursos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_dias_evento`
--

DROP TABLE IF EXISTS `asistencia_dias_evento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_dias_evento` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_evento` int NOT NULL,
  `fecha` date NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_asistencia_dias_evento` (`id_evento`,`fecha`),
  CONSTRAINT `fk_asistencia_dias_evento` FOREIGN KEY (`id_evento`) REFERENCES `asistencia_eventos` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=116 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_eventos`
--

DROP TABLE IF EXISTS `asistencia_eventos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_eventos` (
  `id` int NOT NULL,
  `id_curso` int NOT NULL,
  `fecha_desde` date DEFAULT NULL,
  `fecha_hasta` date DEFAULT NULL,
  `comentario_horario` varchar(20) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `sala` varchar(45) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `nombre_apellido_docente` varchar(150) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `capacidad` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_Eventos_Cursos_idx` (`id_curso`),
  CONSTRAINT `FK_Eventos_Cursos` FOREIGN KEY (`id_curso`) REFERENCES `asistencia_cursos` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_inscripciones`
--

DROP TABLE IF EXISTS `asistencia_inscripciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_inscripciones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_evento` int NOT NULL,
  `cuil` varchar(11) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_unique_inscriptos` (`id_evento`,`cuil`),
  KEY `fk_asistencia_inscriptos_participantes` (`cuil`) /*!80000 INVISIBLE */,
  CONSTRAINT `fk_asistencia_inscriptos_evento` FOREIGN KEY (`id_evento`) REFERENCES `asistencia_eventos` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  CONSTRAINT `fk_asistencia_inscriptos_participantes` FOREIGN KEY (`cuil`) REFERENCES `asistencia_participantes` (`cuil`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB AUTO_INCREMENT=4017 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_notas`
--

DROP TABLE IF EXISTS `asistencia_notas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_notas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_evento` int NOT NULL,
  `cuil` varchar(11) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  `nota` decimal(5,2) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_asistencia_notas` (`id_evento`,`cuil`),
  CONSTRAINT `fk_asistencia_notas_inscriptos` FOREIGN KEY (`id_evento`, `cuil`) REFERENCES `asistencia_inscripciones` (`id_evento`, `cuil`) ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `asistencia_participantes`
--

DROP TABLE IF EXISTS `asistencia_participantes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `asistencia_participantes` (
  `cuil` varchar(11) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  `nombres` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `apellido` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `correo_electronico` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  `es_empleado` tinyint DEFAULT '0',
  `reparticion` varchar(100) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`cuil`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `autorizadores`
--

DROP TABLE IF EXISTS `autorizadores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `autorizadores` (
  `area` varchar(15) NOT NULL,
  `cuil` varchar(11) NOT NULL,
  `descripcion_cargo` varchar(255) NOT NULL,
  `fecha_desde` date NOT NULL,
  PRIMARY KEY (`cuil`),
  UNIQUE KEY `UQ_Area_Curso_FechaDesde` (`area`,`cuil`,`fecha_desde`),
  KEY `FK_Autorizadores_Personas` (`cuil`),
  KEY `FK_Autorizadores_Areas_idx` (`area`),
  CONSTRAINT `FK_Autorizadores_Areas` FOREIGN KEY (`area`) REFERENCES `areas` (`cod`),
  CONSTRAINT `FK_Autorizadores_Persona` FOREIGN KEY (`cuil`) REFERENCES `personas` (`cuil`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `avisos`
--

DROP TABLE IF EXISTS `avisos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `avisos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `titulo` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `contenido` mediumtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `icono` varchar(5) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `visible` tinyint(1) DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `cambios_estados_cursos`
--

DROP TABLE IF EXISTS `cambios_estados_cursos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cambios_estados_cursos` (
  `curso` varchar(15) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date DEFAULT NULL,
  `estado_curso` varchar(10) DEFAULT NULL,
  `comentario` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`curso`),
  KEY `FK_CambiosEstadosCursos_EstadosCursos_idx` (`estado_curso`),
  CONSTRAINT `FK_CambiosEstadosCursos_Curso` FOREIGN KEY (`curso`) REFERENCES `cursos` (`cod`),
  CONSTRAINT `FK_CambiosEstadosCursos_EstadosCursos` FOREIGN KEY (`estado_curso`) REFERENCES `estados_cursos` (`codigo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `cambios_estados_notas_autorizacion`
--

DROP TABLE IF EXISTS `cambios_estados_notas_autorizacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cambios_estados_notas_autorizacion` (
  `id` int NOT NULL AUTO_INCREMENT,
  `estado_nota_autorizacion_cod` varchar(15) NOT NULL,
  `nota_autorizacion_id` int NOT NULL,
  `fecha_desde` datetime NOT NULL,
  `fecha_hasta` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_CambiosEstados_NotaAutorizacion_idx` (`nota_autorizacion_id`),
  KEY `FK_CambiosEstados_Estado_idx` (`estado_nota_autorizacion_cod`),
  CONSTRAINT `FK_CambiosEstados_Estado` FOREIGN KEY (`estado_nota_autorizacion_cod`) REFERENCES `estados_notas_autorizacion` (`cod`),
  CONSTRAINT `FK_CambiosEstados_NotaAutorizacion` FOREIGN KEY (`nota_autorizacion_id`) REFERENCES `notas_autorizacion` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `categoria_chatbot`
--

DROP TABLE IF EXISTS `categoria_chatbot`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categoria_chatbot` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `consultas_chatbot`
--

DROP TABLE IF EXISTS `consultas_chatbot`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `consultas_chatbot` (
  `idConsulta` int NOT NULL AUTO_INCREMENT,
  `consulta` varchar(250) NOT NULL,
  `fecha` date NOT NULL,
  `extra` varchar(350) DEFAULT NULL,
  PRIMARY KEY (`idConsulta`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `control_data_fecha_inicio_cursada`
--

DROP TABLE IF EXISTS `control_data_fecha_inicio_cursada`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `control_data_fecha_inicio_cursada` (
  `id` tinyint NOT NULL DEFAULT '1',
  `maximoCursosXMes` int NOT NULL,
  `maximoCuposXMes` int NOT NULL,
  `maximoCuposXDia` int NOT NULL,
  `mesBloqueado` int DEFAULT NULL,
  `maximoCursosXDia` int NOT NULL,
  `maximoAcumulado` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `coordinadores`
--

DROP TABLE IF EXISTS `coordinadores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `coordinadores` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cuil` varchar(11) NOT NULL,
  `nota_autorizacion_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UQ_Persona_NotaAutorizacion` (`cuil`,`nota_autorizacion_id`),
  KEY `FK_Coordinadores_Persona_idx` (`cuil`),
  KEY `FK_Coordinadores_NotaAutorizacion_idx` (`nota_autorizacion_id`),
  CONSTRAINT `FK_Coordinadores_NotaAutorizacion` FOREIGN KEY (`nota_autorizacion_id`) REFERENCES `notas_autorizacion` (`id`),
  CONSTRAINT `FK_Coordinadores_Persona` FOREIGN KEY (`cuil`) REFERENCES `personas` (`cuil`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=69 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `cursos`
--

DROP TABLE IF EXISTS `cursos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cursos` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(250) NOT NULL,
  `cupo` int NOT NULL DEFAULT '1',
  `cantidad_horas` int NOT NULL DEFAULT '1',
  `medio_inscripcion` varchar(15) NOT NULL,
  `plataforma_dictado` varchar(15) NOT NULL,
  `tipo_capacitacion` varchar(15) NOT NULL,
  `area` varchar(15) NOT NULL,
  `esVigente` tinyint(1) DEFAULT '1',
  `tiene_evento_creado` tinyint(1) DEFAULT '0',
  `es_autogestionado` tinyint(1) DEFAULT '0',
  `tiene_restriccion_edad` tinyint(1) DEFAULT '0',
  `tiene_restriccion_departamento` tinyint(1) DEFAULT '0',
  `publica_pcc` tinyint(1) DEFAULT '0',
  `tiene_correlatividad` tinyint(1) DEFAULT '0',
  `numero_evento` int DEFAULT NULL,
  `esta_maquetado` tinyint(1) DEFAULT '0',
  `esta_configurado` tinyint(1) DEFAULT '0',
  `aplica_sincronizacion_certificados` tinyint(1) DEFAULT '0',
  `url_curso` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`cod`),
  KEY `medio_inscripcion` (`medio_inscripcion`),
  KEY `plataforma_dictado` (`plataforma_dictado`),
  KEY `tipo_capacitacion` (`tipo_capacitacion`),
  KEY `area` (`area`),
  CONSTRAINT `cursos_ibfk_448` FOREIGN KEY (`medio_inscripcion`) REFERENCES `medios_inscripcion` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `cursos_ibfk_449` FOREIGN KEY (`plataforma_dictado`) REFERENCES `plataformas_dictado` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `cursos_ibfk_450` FOREIGN KEY (`tipo_capacitacion`) REFERENCES `tipos_capacitacion` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `cursos_ibfk_451` FOREIGN KEY (`area`) REFERENCES `areas` (`cod`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `departamentos`
--

DROP TABLE IF EXISTS `departamentos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `departamentos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(45) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `diccionario_chatboot`
--

DROP TABLE IF EXISTS `diccionario_chatboot`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `diccionario_chatboot` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pregunta` varchar(450) NOT NULL,
  `respuesta` varchar(450) NOT NULL,
  `imagen` longblob,
  `idCategoria` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_DiccionarioChatbot_Categoria_idx` (`idCategoria`),
  CONSTRAINT `FK_DiccionarioChatbot_Categoria` FOREIGN KEY (`idCategoria`) REFERENCES `categoria_chatbot` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `diccionario_chatbot_no_registrado`
--

DROP TABLE IF EXISTS `diccionario_chatbot_no_registrado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `diccionario_chatbot_no_registrado` (
  `id` int NOT NULL AUTO_INCREMENT,
  `pregunta` varchar(450) NOT NULL,
  `incidencia` int NOT NULL DEFAULT '0',
  `pocesada` tinyint DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `estados_cursos`
--

DROP TABLE IF EXISTS `estados_cursos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `estados_cursos` (
  `codigo` varchar(10) NOT NULL,
  `descripcion` varchar(45) NOT NULL,
  PRIMARY KEY (`codigo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `estados_instancias`
--

DROP TABLE IF EXISTS `estados_instancias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `estados_instancias` (
  `cod` varchar(15) NOT NULL,
  `descripcion` varchar(45) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `estados_notas_autorizacion`
--

DROP TABLE IF EXISTS `estados_notas_autorizacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `estados_notas_autorizacion` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(45) NOT NULL,
  PRIMARY KEY (`cod`),
  UNIQUE KEY `UQ_Nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `eventos`
--

DROP TABLE IF EXISTS `eventos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `eventos` (
  `curso` varchar(15) NOT NULL,
  `perfil` varchar(15) NOT NULL,
  `area_tematica` varchar(15) NOT NULL,
  `tipo_certificacion` varchar(15) NOT NULL,
  `presentacion` text NOT NULL,
  `objetivos` text NOT NULL,
  `ejes_tematicos` text NOT NULL,
  `requisitos_aprobacion` text NOT NULL,
  `certifica_en_cc` tinyint NOT NULL DEFAULT '1',
  `disenio_a_cargo_cc` tinyint NOT NULL DEFAULT '1',
  `fecha_desde` datetime NOT NULL,
  `usuario` varchar(11) NOT NULL,
  PRIMARY KEY (`curso`),
  KEY `FK_eventos_perfil_idx` (`perfil`),
  KEY `FK_eventos_areasTematicas_idx` (`area_tematica`),
  KEY `FK_eventos_tiposCertificacion_idx` (`tipo_certificacion`),
  KEY `FK_eventos_usuario_idx` (`usuario`),
  CONSTRAINT `eventos_ibfk_238` FOREIGN KEY (`perfil`) REFERENCES `perfiles` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `eventos_ibfk_239` FOREIGN KEY (`area_tematica`) REFERENCES `areas_tematicas` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `eventos_ibfk_240` FOREIGN KEY (`tipo_certificacion`) REFERENCES `tipos_certificacion` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `FK_eventos_curso` FOREIGN KEY (`curso`) REFERENCES `cursos` (`cod`),
  CONSTRAINT `FK_eventos_usuario` FOREIGN KEY (`usuario`) REFERENCES `usuarios` (`cuil`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `historico_tutores_en_curso`
--

DROP TABLE IF EXISTS `historico_tutores_en_curso`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historico_tutores_en_curso` (
  `id` int NOT NULL AUTO_INCREMENT,
  `curso_cod` varchar(15) NOT NULL,
  `tutor_cuil` varchar(11) NOT NULL,
  `rol_tutor_cod` varchar(15) NOT NULL,
  `fecha_desde` datetime NOT NULL,
  `fecha_hasta` datetime DEFAULT NULL,
  `nota_de_autorizacion_id` int DEFAULT NULL,
  `usuario_cuil` varchar(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_HistoricoTutores_Curso_idx` (`curso_cod`),
  KEY `FK_HistoricoTutores_Tutor_idx` (`tutor_cuil`),
  KEY `FK_HistoricoTutores_RolTutor_idx` (`rol_tutor_cod`),
  KEY `FK_HistoricoTutores_NotaDeAutorizacion_idx` (`nota_de_autorizacion_id`),
  KEY `UQ_Curso_Tutor_FechaDesde` (`curso_cod`,`tutor_cuil`,`fecha_desde`),
  KEY `FK_HistoricoTutores_Usuario_idx` (`usuario_cuil`),
  CONSTRAINT `FK_HistoricoTutores_Cursos` FOREIGN KEY (`curso_cod`) REFERENCES `cursos` (`cod`),
  CONSTRAINT `FK_HistoricoTutores_NotaDeAutorizacion` FOREIGN KEY (`nota_de_autorizacion_id`) REFERENCES `notas_autorizacion` (`id`),
  CONSTRAINT `FK_HistoricoTutores_RolesTutor` FOREIGN KEY (`rol_tutor_cod`) REFERENCES `roles_tutor` (`cod`),
  CONSTRAINT `FK_HistoricoTutores_Tutores` FOREIGN KEY (`tutor_cuil`) REFERENCES `tutores` (`cuil`),
  CONSTRAINT `FK_HistoricoTutores_Usuario` FOREIGN KEY (`usuario_cuil`) REFERENCES `usuarios` (`cuil`)
) ENGINE=InnoDB AUTO_INCREMENT=110 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `instancias`
--

DROP TABLE IF EXISTS `instancias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `instancias` (
  `curso` varchar(15) NOT NULL,
  `fecha_inicio_curso` date NOT NULL,
  `fecha_fin_curso` date NOT NULL,
  `fecha_inicio_inscripcion` date NOT NULL,
  `fecha_fin_inscripcion` date NOT NULL,
  `es_publicada_portal_cc` tinyint(1) DEFAULT NULL,
  `cupo` int DEFAULT NULL,
  `cantidad_horas` int DEFAULT NULL,
  `es_autogestionado` tinyint(1) DEFAULT NULL,
  `tiene_correlatividad` tinyint(1) DEFAULT NULL,
  `tiene_restriccion_edad` tinyint(1) DEFAULT NULL,
  `tiene_restriccion_departamento` tinyint(1) DEFAULT NULL,
  `datos_solictud` varchar(150) DEFAULT NULL,
  `estado_instancia` varchar(15) DEFAULT NULL,
  `medio_inscripcion` varchar(15) DEFAULT NULL,
  `plataforma_dictado` varchar(15) DEFAULT NULL,
  `tipo_capacitacion` varchar(15) DEFAULT NULL,
  `comentario` varchar(350) DEFAULT NULL,
  `asignado` varchar(11) DEFAULT NULL,
  `cantidad_inscriptos` int DEFAULT '0',
  `cantidad_certificados` int DEFAULT '0',
  `fecha_suba_certificados` date DEFAULT NULL,
  `restriccion_edad_desde` int DEFAULT NULL,
  `restriccion_edad_hasta` int DEFAULT NULL,
  PRIMARY KEY (`curso`,`fecha_inicio_curso`),
  KEY `FK_Instancias_EstadosInstancias_idx` (`estado_instancia`),
  KEY `Intancias_MediosInscripcion_idx` (`medio_inscripcion`),
  KEY `FK_Instancias_PlataformasDictados_idx` (`plataforma_dictado`),
  KEY `FK_Instancias_TiposCapacitacion_idx` (`tipo_capacitacion`),
  KEY `Instancias_Usuarios_idx` (`asignado`),
  CONSTRAINT `FK_Instancias_PlataformasDictados` FOREIGN KEY (`plataforma_dictado`) REFERENCES `plataformas_dictado` (`cod`),
  CONSTRAINT `FK_Instancias_TiposCapacitacion` FOREIGN KEY (`tipo_capacitacion`) REFERENCES `tipos_capacitacion` (`cod`),
  CONSTRAINT `FK_Intancias_MediosInscripcion` FOREIGN KEY (`medio_inscripcion`) REFERENCES `medios_inscripcion` (`cod`),
  CONSTRAINT `instancias_ibfk_1` FOREIGN KEY (`curso`) REFERENCES `cursos` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `instancias_ibfk_2` FOREIGN KEY (`estado_instancia`) REFERENCES `estados_instancias` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `Instancias_Usuarios` FOREIGN KEY (`asignado`) REFERENCES `usuarios` (`cuil`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `medios_inscripcion`
--

DROP TABLE IF EXISTS `medios_inscripcion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `medios_inscripcion` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `esVigente` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `ministerios`
--

DROP TABLE IF EXISTS `ministerios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ministerios` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `esVigente` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Table structure for table `notas_autorizacion`
--

DROP TABLE IF EXISTS `notas_autorizacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notas_autorizacion` (
  `id` int NOT NULL AUTO_INCREMENT,
  `autorizador_cuil` varchar(11) DEFAULT NULL,
  `fecha_desde` date NOT NULL,
  `ruta_archivo_local` varchar(255) DEFAULT NULL,
  `usuario_cuil` varchar(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK_NotaAutorizacion_Usuario_idx` (`usuario_cuil`),
  CONSTRAINT `FK_NotaAutorizacion_Usuario` FOREIGN KEY (`usuario_cuil`) REFERENCES `usuarios` (`cuil`)
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `perfiles`
--

DROP TABLE IF EXISTS `perfiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `perfiles` (
  `cod` varchar(15) NOT NULL,
  `descripcion` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `personas`
--

DROP TABLE IF EXISTS `personas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personas` (
  `cuil` varchar(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `mail` varchar(100) DEFAULT NULL,
  `celular` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`cuil`),
  UNIQUE KEY `mail_UNIQUE` (`mail`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `plataformas_dictado`
--

DROP TABLE IF EXISTS `plataformas_dictado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plataformas_dictado` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `esVigente` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `restricciones_por_correlatividad`
--

DROP TABLE IF EXISTS `restricciones_por_correlatividad`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `restricciones_por_correlatividad` (
  `curso` varchar(15) NOT NULL,
  `fecha_inicio_curso` date NOT NULL,
  `curso_correlativo` varchar(15) NOT NULL,
  PRIMARY KEY (`curso`,`fecha_inicio_curso`,`curso_correlativo`),
  KEY `curso_correlativo` (`curso_correlativo`),
  CONSTRAINT `restricciones_por_correlatividad_ibfk_1` FOREIGN KEY (`curso`, `fecha_inicio_curso`) REFERENCES `instancias` (`curso`, `fecha_inicio_curso`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `restricciones_por_correlatividad_ibfk_2` FOREIGN KEY (`curso_correlativo`) REFERENCES `cursos` (`cod`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `restricciones_por_departamento`
--

DROP TABLE IF EXISTS `restricciones_por_departamento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `restricciones_por_departamento` (
  `curso` varchar(15) NOT NULL,
  `fecha_inicio_curso` date NOT NULL,
  `departamento_id` int NOT NULL,
  PRIMARY KEY (`curso`,`fecha_inicio_curso`,`departamento_id`),
  KEY `departamento_id` (`departamento_id`),
  CONSTRAINT `restricciones_por_departamento_ibfk_1` FOREIGN KEY (`curso`, `fecha_inicio_curso`) REFERENCES `instancias` (`curso`, `fecha_inicio_curso`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `restricciones_por_departamento_ibfk_2` FOREIGN KEY (`departamento_id`) REFERENCES `departamentos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `roles_tutor`
--

DROP TABLE IF EXISTS `roles_tutor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles_tutor` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`cod`),
  KEY `UQ_Nombre` (`nombre`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `tipos_capacitacion`
--

DROP TABLE IF EXISTS `tipos_capacitacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipos_capacitacion` (
  `cod` varchar(15) NOT NULL,
  `nombre` varchar(100) DEFAULT NULL,
  `esVigente` tinyint(1) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `tipos_certificacion`
--

DROP TABLE IF EXISTS `tipos_certificacion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipos_certificacion` (
  `cod` varchar(15) NOT NULL,
  `descripcion` varchar(250) DEFAULT NULL,
  PRIMARY KEY (`cod`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `tutores`
--

DROP TABLE IF EXISTS `tutores`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutores` (
  `cuil` varchar(11) NOT NULL,
  `area` varchar(15) DEFAULT NULL,
  `esReferente` char(1) DEFAULT NULL,
  PRIMARY KEY (`cuil`),
  KEY `FK_Tutores_Areas_idx` (`area`),
  CONSTRAINT `FK_Tutores_Personas` FOREIGN KEY (`cuil`) REFERENCES `personas` (`cuil`) ON UPDATE CASCADE,
  CONSTRAINT `tutores_ibfk_1` FOREIGN KEY (`area`) REFERENCES `areas` (`cod`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `tutores_x_instancia`
--

DROP TABLE IF EXISTS `tutores_x_instancia`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutores_x_instancia` (
  `cuil` varchar(11) NOT NULL,
  `curso` varchar(15) NOT NULL,
  `fecha_inicio_curso` date NOT NULL,
  PRIMARY KEY (`cuil`,`curso`,`fecha_inicio_curso`),
  KEY `FK_TutoresXInstancia_Instancia_idx` (`curso`,`fecha_inicio_curso`),
  CONSTRAINT `FK_TutoresXInstancia_Instancia` FOREIGN KEY (`curso`, `fecha_inicio_curso`) REFERENCES `instancias` (`curso`, `fecha_inicio_curso`) ON UPDATE CASCADE,
  CONSTRAINT `FK_TutoresXInstancia_Tutores` FOREIGN KEY (`cuil`) REFERENCES `tutores` (`cuil`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `cuil` varchar(11) NOT NULL,
  `contrasenia` varchar(100) NOT NULL,
  `rol` varchar(15) NOT NULL,
  `area` varchar(15) DEFAULT NULL,
  `necesitaCbioContrasenia` tinyint(1) DEFAULT '0',
  `esExcepcionParaFechas` tinyint(1) DEFAULT '0',
  `activo` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`cuil`),
  KEY `FK_Usuarios_Area_idx` (`area`),
  KEY `FK_Usuarios_Rol` (`rol`),
  CONSTRAINT `FK_Usuarios_Persona` FOREIGN KEY (`cuil`) REFERENCES `personas` (`cuil`) ON UPDATE CASCADE,
  CONSTRAINT `usuarios_ibfk_191` FOREIGN KEY (`rol`) REFERENCES `roles` (`cod`) ON UPDATE CASCADE,
  CONSTRAINT `usuarios_ibfk_192` FOREIGN KEY (`area`) REFERENCES `areas` (`cod`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-11 19:12:43


# IMPORTANTE:

REGLA DE DOCUMENTACIÓN (JSDoc/TSDoc):

"De ahora en adelante, cada vez que generes código (Clases, Interfaces, Métodos Públicos, DTOs, servicios), debes incluir documentación JSDoc completa sobre la definición.

OBJETIVO: Que al pasar el mouse sobre la clase o función en VS Code, se vea una explicación clara de qué hace, qué recibe y qué devuelve.

ESTÁNDARES A SEGUIR:

Formato: Usa el bloque /** ... */.

Idioma: Inglés (siguiendo las reglas de ARCHITECTURE.md).

Contenido Obligatorio:

Descripción breve: Qué hace el componente.

@param: Explica cada parámetro, especialmente si hay restricciones (ej: "No puede ser negativo").

@returns: Qué devuelve exactamente (o void).

@throws: (CRÍTICO) Documenta qué errores de Dominio (AppError) puede lanzar ese método (ej: MinestryAlreadyExists).

En DTOs: Documenta las propiedades para saber qué validaciones tienen sin abrir el archivo."


NOTA PARA LA IA:

-- @Rule: Indica una regla de negocio para la Entidad de Dominio.

ENUM: Deben crearse como tipos/enums en TypeScript.

TINYINT(1): Debe tratarse como boolean.

FIN DEL MANIFIESTO. Al generar código, verifica siempre:

¿Estoy rompiendo el encapsulamiento?

¿Estoy importando infraestructura en el dominio?

¿Estoy usando tipos estrictos?