import { Router } from 'express';
import { ministerioRouter } from './ministerio.routes';
import { areaRouter } from './area.routes';
import { personaRouter } from './persona.routes';
import { rolRouter } from './rol.routes';
import { medioInscripcionRouter } from './medio-inscripcion.routes';
import { plataformaDictadoRouter } from './plataforma-dictado.routes';
import { tipoCapacitacionRouter } from './tipo-capacitacion.routes';
import { estadoCursoRouter } from './estado-curso.routes';
import { estadoInstanciaRouter } from './estado-instancia.routes';
import { estadoNotaAutorizacionRouter } from './estado-nota-autorizacion.routes';
import { rolTutorRouter } from './rol-tutor.routes';
import { areaTematicaRouter } from './area-tematica.routes';
import { perfilRouter } from './perfil.routes';
import { tipoCertificacionRouter } from './tipo-certificacion.routes';

const router = Router();

router.use('/ministerios', ministerioRouter);
router.use('/areas', areaRouter);
router.use('/personas', personaRouter);
router.use('/roles', rolRouter);
router.use('/mediosInscripcion', medioInscripcionRouter);
router.use('/plataformasDictado', plataformaDictadoRouter);
router.use('/tiposCapacitacion', tipoCapacitacionRouter);
router.use('/estadosCursos', estadoCursoRouter);
router.use('/estadosInstancias', estadoInstanciaRouter);
router.use('/estadosNotasAutorizacion', estadoNotaAutorizacionRouter);
router.use('/rolesTutor', rolTutorRouter);
router.use('/areasTematicas', areaTematicaRouter);
router.use('/perfiles', perfilRouter);
router.use('/tiposCertificacion', tipoCertificacionRouter);

import { departamentoRoutes } from './departamento.routes';
router.use('/departamentos', departamentoRoutes);


import { categoriaChatbotRouter } from './categoria-chatbot.routes';
router.use('/categoriasChatbot', categoriaChatbotRouter);


import { avisoRouter } from './aviso.routes';
router.use('/avisos', avisoRouter);

import { usuarioRoutes } from './usuario.routes';
router.use('/usuarios', usuarioRoutes);

import tutorRoutes from './tutor.routes';
router.use('/tutores', tutorRoutes);

import { controlDataFechaInicioCursadaRouter } from './control-data-fecha-inicio-cursada.routes';
router.use('/controlDataFechaInicioCursada', controlDataFechaInicioCursadaRouter);

import { cursoRoutes } from './curso.routes';
router.use('/cursos', cursoRoutes);

export { router as routes };
