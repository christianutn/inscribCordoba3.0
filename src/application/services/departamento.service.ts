import { inject, injectable } from 'tsyringe';
import { IDepartamentoRepository } from '../../domain/interfaces/IDepartamentoRepository';
import { CreateDepartamentoDto, UpdateDepartamentoDto } from '../dtos/departamento.dto';
import { Departamento } from '../../domain/entities/departamento.entity';
import { AppError } from '../../domain/errors/AppError';

@injectable()
export class DepartamentoService {
    constructor(
        @inject('IDepartamentoRepository') private repository: IDepartamentoRepository
    ) { }

    async getAll(): Promise<Departamento[]> {
        return await this.repository.getAll();
    }

    async getById(id: number): Promise<Departamento> {
        const departamento = await this.repository.getById(id);
        if (!departamento) {
            throw new AppError('Departamento no encontrado', 404);
        }
        return departamento;
    }

    async create(dto: CreateDepartamentoDto): Promise<Departamento> {
        // En un futuro aqui se podria validar duplicados si fuera requerimiento
        return await this.repository.create({ nombre: dto.nombre });
    }

    async update(id: number, dto: UpdateDepartamentoDto): Promise<Departamento> {
        const departamento = await this.repository.getById(id);
        if (!departamento) {
            throw new AppError('Departamento no encontrado', 404);
        }

        const updatedDepartamento = await this.repository.update(id, { nombre: dto.nombre });
        if (!updatedDepartamento) {
            throw new AppError('Error al actualizar el departamento', 500);
        }
        return updatedDepartamento;
    }

    async delete(id: number): Promise<void> {
        const departamento = await this.repository.getById(id);
        if (!departamento) {
            throw new AppError('Departamento no encontrado', 404);
        }
        await this.repository.delete(id);
    }
}
