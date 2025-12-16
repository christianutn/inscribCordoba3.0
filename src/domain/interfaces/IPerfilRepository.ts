import { Perfil } from '../entities/perfil.entity';

export interface IPerfilRepository {
    findAll(): Promise<Perfil[]>;
    findByPk(cod: string): Promise<Perfil | null>;
    create(perfil: Perfil): Promise<Perfil>;
    update(perfil: Perfil): Promise<Perfil | null>;
    delete(cod: string): Promise<boolean>;
}
