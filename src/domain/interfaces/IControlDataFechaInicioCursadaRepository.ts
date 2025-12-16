import { ControlDataFechaInicioCursada } from '../entities/control-data-fecha-inicio-cursada.entity';

export interface IControlDataFechaInicioCursadaRepository {
    /**
     * Obtiene todos los registros de control.
     */
    getAll(): Promise<ControlDataFechaInicioCursada[]>;

    /**
     * Obtiene un registro por su ID.
     * @param id ID del registro
     */
    getById(id: number): Promise<ControlDataFechaInicioCursada | null>;

    /**
     * Crea un nuevo registro de control.
     * @param data Datos de la entidad a crear
     */
    create(data: ControlDataFechaInicioCursada): Promise<ControlDataFechaInicioCursada>;

    /**
     * Actualiza un registro existente.
     * @param data Datos de la entidad actualizada
     */
    update(data: ControlDataFechaInicioCursada): Promise<void>;
}
