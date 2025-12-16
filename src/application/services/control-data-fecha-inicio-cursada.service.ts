import { inject, injectable } from 'tsyringe';
import { IControlDataFechaInicioCursadaRepository } from '../../domain/interfaces/IControlDataFechaInicioCursadaRepository';
import {
    CreateControlDataDto,
    UpdateControlDataDto,
    ControlDataResponseDto,
} from '../dtos/control-data-fecha-inicio-cursada.dto';
import { ControlDataFechaInicioCursada } from '../../domain/entities/control-data-fecha-inicio-cursada.entity';
import { plainToInstance } from 'class-transformer';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class ControlDataFechaInicioCursadaService {
    constructor(
        @inject('IControlDataFechaInicioCursadaRepository')
        private readonly repository: IControlDataFechaInicioCursadaRepository
    ) { }

    async getAll(): Promise<ControlDataResponseDto[]> {
        const data = await this.repository.getAll();
        return plainToInstance(ControlDataResponseDto, data, {
            excludeExtraneousValues: true,
        });
    }

    async getById(id: number): Promise<ControlDataResponseDto> {
        const data = await this.repository.getById(id);
        if (!data) {
            throw new AppError('ControlData not found', 404);
        }
        return plainToInstance(ControlDataResponseDto, data, {
            excludeExtraneousValues: true,
        });
    }

    async create(dto: CreateControlDataDto): Promise<ControlDataResponseDto> {
        const existing = await this.repository.getById(dto.id);
        if (existing) {
            throw new AppError('ControlData with this ID already exists', 400);
        }

        const entity = new ControlDataFechaInicioCursada(
            dto.id,
            dto.maximoCursosXMes,
            dto.maximoCuposXMes,
            dto.maximoCuposXDia,
            dto.mesBloqueado !== undefined ? dto.mesBloqueado : null,
            dto.maximoCursosXDia,
            dto.maximoAcumulado
        );

        const created = await this.repository.create(entity);
        return plainToInstance(ControlDataResponseDto, created, {
            excludeExtraneousValues: true,
        });
    }

    async update(id: number, dto: UpdateControlDataDto): Promise<void> {
        const existing = await this.repository.getById(id);
        if (!existing) {
            throw new AppError('ControlData not found', 404);
        }

        const updatedEntity = new ControlDataFechaInicioCursada(
            existing.id,
            dto.maximoCursosXMes ?? existing.maximoCursosXMes,
            dto.maximoCuposXMes ?? existing.maximoCuposXMes,
            dto.maximoCuposXDia ?? existing.maximoCuposXDia,
            dto.mesBloqueado !== undefined ? dto.mesBloqueado : existing.mesBloqueado,
            dto.maximoCursosXDia ?? existing.maximoCursosXDia,
            dto.maximoAcumulado ?? existing.maximoAcumulado
        );

        await this.repository.update(updatedEntity);
    }
}
