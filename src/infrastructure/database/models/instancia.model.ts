import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Represents the 'instancias' table model.
 * This model manages the specific instances of courses, including dates, capacity, and restrictions.
 */
export class InstanciaModel extends Model {
    /** Course identifier code (Primary Key) */
    declare curso: string;
    /** Course start date (Primary Key) */
    declare fecha_inicio_curso: Date;
    /** Course end date */
    declare fecha_fin_curso: Date;
    /** Registration period start date */
    declare fecha_inicio_inscripcion: Date;
    /** Registration period end date */
    declare fecha_fin_inscripcion: Date;
    /** Visibility flag for the CC portal */
    declare es_publicada_portal_cc: boolean | null;
    /** Maximum student capacity */
    declare cupo: number | null;
    /** Total hours of the course */
    declare cantidad_horas: number | null;
    /** Indicates if the course is self-managed */
    declare es_autogestionado: boolean | null;
    /** Flag for prerequisite requirements */
    declare tiene_correlatividad: boolean | null;
    /** Flag for age-based restrictions */
    declare tiene_restriccion_edad: boolean | null;
    /** Flag for department/location restrictions */
    declare tiene_restriccion_departamento: boolean | null;
    /** Application/Request data details */
    declare datos_solictud: string | null;
    /** Status identifier code */
    declare estado_instancia: string | null;
    /** Enrollment method code */
    declare medio_inscripcion: string | null;
    /** Delivery platform code */
    declare plataforma_dictado: string | null;
    /** Training type classification */
    declare tipo_capacitacion: string | null;
    /** General observations or comments */
    declare comentario: string | null;
    /** Assigned user (CUIL) */
    declare asignado: string | null;
    /** Current count of enrolled students */
    declare cantidad_inscriptos: number;
    /** Number of issued certificates */
    declare cantidad_certificados: number;
    /** Date when certificates were uploaded */
    declare fecha_suba_certificados: Date | null;
    /** Minimum age requirement */
    declare restriccion_edad_desde: number | null;
    /** Maximum age requirement */
    declare restriccion_edad_hasta: number | null;
}

InstanciaModel.init(
    {
        curso: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        fecha_inicio_curso: {
            type: DataTypes.DATEONLY,
            primaryKey: true,
            allowNull: false,
        },
        fecha_fin_curso: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        fecha_inicio_inscripcion: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        fecha_fin_inscripcion: {
            type: DataTypes.DATEONLY,
            allowNull: false,
        },
        es_publicada_portal_cc: {
            type: DataTypes.BOOLEAN,
            defaultValue: null,
        },
        cupo: {
            type: DataTypes.INTEGER,
            defaultValue: null,
        },
        cantidad_horas: {
            type: DataTypes.INTEGER,
            defaultValue: null,
        },
        es_autogestionado: {
            type: DataTypes.BOOLEAN,
            defaultValue: null,
        },
        tiene_correlatividad: {
            type: DataTypes.BOOLEAN,
            defaultValue: null,
        },
        tiene_restriccion_edad: {
            type: DataTypes.BOOLEAN,
            defaultValue: null,
        },
        tiene_restriccion_departamento: {
            type: DataTypes.BOOLEAN,
            defaultValue: null,
        },
        datos_solictud: {
            type: DataTypes.STRING(150),
            defaultValue: null,
        },
        estado_instancia: {
            type: DataTypes.STRING(15),
            defaultValue: null,
        },
        medio_inscripcion: {
            type: DataTypes.STRING(15),
            defaultValue: null,
        },
        plataforma_dictado: {
            type: DataTypes.STRING(15),
            defaultValue: null,
        },
        tipo_capacitacion: {
            type: DataTypes.STRING(15),
            defaultValue: null,
        },
        comentario: {
            type: DataTypes.STRING(350),
            defaultValue: null,
        },
        asignado: {
            type: DataTypes.STRING(11),
            defaultValue: null,
        },
        cantidad_inscriptos: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        cantidad_certificados: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        fecha_suba_certificados: {
            type: DataTypes.DATEONLY,
            defaultValue: null,
        },
        restriccion_edad_desde: {
            type: DataTypes.INTEGER,
            defaultValue: null,
        },
        restriccion_edad_hasta: {
            type: DataTypes.INTEGER,
            defaultValue: null,
        },
    },
    {
        sequelize,
        tableName: 'instancias',
        timestamps: false,
    }
);