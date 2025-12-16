import { inject, injectable } from 'tsyringe';
import { ICursoRepository } from '../../domain/interfaces/ICursoRepository';
import { CreateCursoDto, UpdateCursoDto } from '../dtos/create-curso.dto';
import { CursoResponseDto } from '../dtos/curso-response.dto';
import { Curso } from '../../domain/entities/curso.entity';
import { AppError } from '../../domain/errors/AppError';
import { plainToInstance } from 'class-transformer';

@injectable()
export class CursoService {
    constructor(
        @inject('ICursoRepository')
        private readonly cursoRepository: ICursoRepository
    ) { }

    async getAll(): Promise<CursoResponseDto[]> {
        const cursos = await this.cursoRepository.findAll();
        return plainToInstance(CursoResponseDto, cursos, {
            excludeExtraneousValues: true,
        });
    }

    async getById(cod: string): Promise<CursoResponseDto> {
        const curso = await this.cursoRepository.findByCod(cod);
        if (!curso) {
            throw new AppError('Curso not found', 404);
        }
        return plainToInstance(CursoResponseDto, curso, {
            excludeExtraneousValues: true,
        });
    }

    async create(dto: CreateCursoDto): Promise<CursoResponseDto> {
        const existingCurso = await this.cursoRepository.findByCod(dto.cod);
        if (existingCurso) {
            throw new AppError('Curso already exists with this code', 400);
        }

        const curso = Curso.create(
            dto.cod,
            dto.nombre,
            dto.cupo,
            dto.cantidadHoras,
            dto.medioInscripcion,
            dto.plataformaDictado,
            dto.tipoCapacitacion,
            dto.area,
            dto.esVigente,
            dto.tieneEventoCreado,
            dto.esAutogestionado,
            dto.tieneRestriccionEdad,
            dto.tieneRestriccionDepartamento,
            dto.publicaPcc,
            dto.tieneCorrelatividad,
            dto.estaMaquetado,
            dto.estaConfigurado,
            dto.aplicaSincronizacionCertificados,
            dto.numeroEvento,
            dto.urlCurso
        );

        const createdCurso = await this.cursoRepository.create(curso);
        return plainToInstance(CursoResponseDto, createdCurso, {
            excludeExtraneousValues: true,
        });
    }

    async update(cod: string, dto: UpdateCursoDto): Promise<void> {
        const curso = await this.cursoRepository.findByCod(cod);
        if (!curso) {
            throw new AppError('Curso not found', 404);
        }

        // Since Curso entity is immutable-ish (no setters), we mostly recreate or would add methods to Entity.
        // Ideally we'd have semantic methods like `curso.updateDetails(...)`.
        // But sticking to the pattern of restoring/replacing for CRUD simplicity if allowed,
        // or better, adhering to DDD, we should reconstruct with new values.
        // However, the `Curso` entity defined earlier only has getters.
        // I will use `Curso.restore` to create the updated instance with new values overriding old ones or keeping old ones.

        // Actually, `UpdateCursoDto` might extend `CreateCursoDto` but `cod` should match or be ignored if passed in body vs param.
        // Usually update doesn't change ID.

        const updatedCurso = Curso.restore(
            cod, // Key from param
            dto.nombre,
            dto.cupo,
            dto.cantidadHoras,
            dto.medioInscripcion,
            dto.plataformaDictado,
            dto.tipoCapacitacion,
            dto.area,
            dto.esVigente ?? curso.esVigente,
            dto.tieneEventoCreado ?? curso.tieneEventoCreado,
            dto.esAutogestionado ?? curso.esAutogestionado,
            dto.tieneRestriccionEdad ?? curso.tieneRestriccionEdad,
            dto.tieneRestriccionDepartamento ?? curso.tieneRestriccionDepartamento,
            dto.publicaPcc ?? curso.publicaPcc,
            dto.tieneCorrelatividad ?? curso.tieneCorrelatividad,
            dto.estaMaquetado ?? curso.estaMaquetado,
            dto.estaConfigurado ?? curso.estaConfigurado,
            dto.aplicaSincronizacionCertificados ?? curso.aplicaSincronizacionCertificados,
            dto.numeroEvento ?? curso.numeroEvento,
            dto.urlCurso ?? curso.urlCurso
        );

        await this.cursoRepository.update(updatedCurso);
    }
}
