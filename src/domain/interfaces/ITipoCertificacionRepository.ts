import { TipoCertificacion } from '../entities/tipo-certificacion.entity';

export interface ITipoCertificacionRepository {
    findAll(): Promise<TipoCertificacion[]>;
    findByPk(cod: string): Promise<TipoCertificacion | null>;
    create(tipoCertificacion: TipoCertificacion): Promise<TipoCertificacion>;
    update(tipoCertificacion: TipoCertificacion): Promise<TipoCertificacion | null>;
    delete(cod: string): Promise<boolean>;
}
