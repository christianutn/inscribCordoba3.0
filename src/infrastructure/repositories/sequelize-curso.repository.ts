import { injectable } from 'tsyringe';
import { ICursoRepository } from '../../domain/interfaces/ICursoRepository';
import { Curso } from '../../domain/entities/curso.entity';
import { CursoModel } from '../database/models/curso.model';

@injectable()
export class SequelizeCursoRepository implements ICursoRepository {
    async findAll(): Promise<Curso[]> {
        const models = await CursoModel.findAll();
        return models.map((model) => this.toDomain(model));
    }

    async findByCod(cod: string): Promise<Curso | null> {
        const model = await CursoModel.findByPk(cod);
        return model ? this.toDomain(model) : null;
    }

    async create(curso: Curso): Promise<Curso> {
        const model = await CursoModel.create(this.toPersistence(curso));
        return this.toDomain(model);
    }

    async update(curso: Curso): Promise<void> {
        await CursoModel.update(this.toPersistence(curso), {
            where: { cod: curso.cod },
        });
    }

    private toDomain(model: CursoModel): Curso {
        return Curso.restore(
            model.cod,
            model.nombre,
            model.cupo,
            model.cantidad_horas,
            model.medio_inscripcion,
            model.plataforma_dictado,
            model.tipo_capacitacion,
            model.area,
            !!model.esVigente,
            !!model.tiene_evento_creado,
            !!model.es_autogestionado,
            !!model.tiene_restriccion_edad,
            !!model.tiene_restriccion_departamento,
            !!model.publica_pcc,
            !!model.tiene_correlatividad,
            !!model.esta_maquetado,
            !!model.esta_configurado,
            !!model.aplica_sincronizacion_certificados,
            model.numero_evento,
            model.url_curso
        );
    }

    private toPersistence(curso: Curso): any {
        return {
            cod: curso.cod,
            nombre: curso.nombre,
            cupo: curso.cupo,
            cantidad_horas: curso.cantidadHoras,
            medio_inscripcion: curso.medioInscripcion,
            plataforma_dictado: curso.plataformaDictado,
            tipo_capacitacion: curso.tipoCapacitacion,
            area: curso.area,
            esVigente: curso.esVigente,
            tiene_evento_creado: curso.tieneEventoCreado,
            es_autogestionado: curso.esAutogestionado,
            tiene_restriccion_edad: curso.tieneRestriccionEdad,
            tiene_restriccion_departamento: curso.tieneRestriccionDepartamento,
            publica_pcc: curso.publicaPcc,
            tiene_correlatividad: curso.tieneCorrelatividad,
            esta_maquetado: curso.estaMaquetado,
            esta_configurado: curso.estaConfigurado,
            aplica_sincronizacion_certificados: curso.aplicaSincronizacionCertificados,
            numero_evento: curso.numeroEvento,
            url_curso: curso.urlCurso,
        };
    }
}
