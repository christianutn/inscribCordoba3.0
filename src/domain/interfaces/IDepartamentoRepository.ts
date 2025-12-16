import { Departamento } from '../entities/departamento.entity';

export interface IDepartamentoRepository {
    getAll(): Promise<Departamento[]>;
    getById(id: number): Promise<Departamento | null>;
    create(data: Partial<Departamento>): Promise<Departamento>;
    update(id: number, data: Partial<Departamento>): Promise<Departamento | null>;
    delete(id: number): Promise<boolean>;
}
