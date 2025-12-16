import { container } from 'tsyringe';
import { SequelizeMinisterioRepository } from '../repositories/sequelize-ministerio.repository';
import { SequelizeAreaRepository } from '../repositories/sequelize-area.repository';
import { SequelizePersonaRepository } from '../repositories/sequelize-persona.repository';
import { SequelizeRolRepository } from '../repositories/sequelize-rol.repository';
import { SequelizeMedioInscripcionRepository } from '../repositories/sequelize-medio-inscripcion.repository';
import { SequelizePlataformaDictadoRepository } from '../repositories/sequelize-plataforma-dictado.repository';
import { SequelizeTipoCapacitacionRepository } from '../repositories/sequelize-tipo-capacitacion.repository';
import { SequelizeEstadoCursoRepository } from '../repositories/sequelize-estado-curso.repository';
import { SequelizeEstadoInstanciaRepository } from '../repositories/sequelize-estado-instancia.repository';
import { SequelizeEstadoNotaAutorizacionRepository } from '../repositories/sequelize-estado-nota-autorizacion.repository';
import { SequelizeRolTutorRepository } from '../repositories/sequelize-rol-tutor.repository';
import { SequelizeAreaTematicaRepository } from '../repositories/sequelize-area-tematica.repository';
import { SequelizePerfilRepository } from '../repositories/sequelize-perfil.repository';
import { SequelizeTipoCertificacionRepository } from '../repositories/sequelize-tipo-certificacion.repository';


container.register('IMinisterioRepository', {
    useClass: SequelizeMinisterioRepository,
});

container.register('IAreaRepository', {
    useClass: SequelizeAreaRepository,
});

container.register('IPersonaRepository', {
    useClass: SequelizePersonaRepository,
});

container.register('IRolRepository', {
    useClass: SequelizeRolRepository,
});

container.register('IMedioInscripcionRepository', {
    useClass: SequelizeMedioInscripcionRepository,
});

container.register('IPlataformaDictadoRepository', {
    useClass: SequelizePlataformaDictadoRepository,
});

container.register('ITipoCapacitacionRepository', {
    useClass: SequelizeTipoCapacitacionRepository,
});

container.register('IEstadoCursoRepository', {
    useClass: SequelizeEstadoCursoRepository,
});

container.register('IEstadoInstanciaRepository', {
    useClass: SequelizeEstadoInstanciaRepository,
});

container.register('IEstadoNotaAutorizacionRepository', {
    useClass: SequelizeEstadoNotaAutorizacionRepository,
});

container.register('IRolTutorRepository', {
    useClass: SequelizeRolTutorRepository,
});

container.register('IAreaTematicaRepository', {
    useClass: SequelizeAreaTematicaRepository,
});


container.register('IPerfilRepository', {
    useClass: SequelizePerfilRepository,
});

container.register('ITipoCertificacionRepository', {
    useClass: SequelizeTipoCertificacionRepository,
});

import { SequelizeDepartamentoRepository } from '../repositories/sequelize-departamento.repository';
container.register('IDepartamentoRepository', {
    useClass: SequelizeDepartamentoRepository,
});

import { SequelizeCategoriaChatbotRepository } from '../repositories/sequelize-categoria-chatbot.repository';
container.register('ICategoriaChatbotRepository', {
    useClass: SequelizeCategoriaChatbotRepository,
});

import { SequelizeAvisoRepository } from '../repositories/sequelize-aviso.repository';
container.register('IAvisoRepository', {
    useClass: SequelizeAvisoRepository,
});

import { SequelizeUsuarioRepository } from '../repositories/sequelize-usuario.repository';
import { BcryptEncryptionService } from '../security/BcryptEncryptionService';

container.register('IUsuarioRepository', {
    useClass: SequelizeUsuarioRepository,
});

container.register('IEncryptionService', {
    useClass: BcryptEncryptionService,
});

import { SequelizeTutorRepository } from '../repositories/sequelize-tutor.repository';
container.register('ITutorRepository', {
    useClass: SequelizeTutorRepository,

});


import { SequelizeControlDataFechaInicioCursadaRepository } from '../repositories/sequelize-control-data-fecha-inicio-cursada.repository';
container.register('IControlDataFechaInicioCursadaRepository', {
    useClass: SequelizeControlDataFechaInicioCursadaRepository,
});

import { SequelizeCursoRepository } from '../repositories/sequelize-curso.repository';
container.register('ICursoRepository', {
    useClass: SequelizeCursoRepository,
});
