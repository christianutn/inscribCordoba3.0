import { Aviso } from '../entities/aviso.entity';

export interface IAvisoRepository {
    findAll(): Promise<Aviso[]>;
    findById(id: number): Promise<Aviso | null>;
    create(aviso: Aviso): Promise<Aviso>;
    update(aviso: Aviso): Promise<void>;
    delete(id: number): Promise<void>;
}
