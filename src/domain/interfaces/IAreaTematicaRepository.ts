import { AreaTematica } from '../entities/area-tematica.entity';

export interface IAreaTematicaRepository {
    findAll(): Promise<AreaTematica[]>;
    findByPk(cod: string): Promise<AreaTematica | null>;
    create(areaTematica: AreaTematica): Promise<AreaTematica>;
    update(areaTematica: AreaTematica): Promise<AreaTematica | null>;
    delete(cod: string): Promise<boolean>;
}
