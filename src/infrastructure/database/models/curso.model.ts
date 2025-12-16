import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class CursoModel extends Model {
    declare cod: string;
    declare nombre: string;
    declare cupo: number;
    declare cantidad_horas: number;
    declare medio_inscripcion: string;
    declare plataforma_dictado: string;
    declare tipo_capacitacion: string;
    declare area: string;
    declare esVigente: boolean;
    declare tiene_evento_creado: boolean;
    declare es_autogestionado: boolean;
    declare tiene_restriccion_edad: boolean;
    declare tiene_restriccion_departamento: boolean;
    declare publica_pcc: boolean;
    declare tiene_correlatividad: boolean;
    declare numero_evento: number | null;
    declare esta_maquetado: boolean;
    declare esta_configurado: boolean;
    declare aplica_sincronizacion_certificados: boolean;
    declare url_curso: string | null;

    // Add getters that map to camelCase if needed, but repository handles mapping.
    // The repository uses property access.
    // In `init`, we define the fields.
    // Repository accesses `model.cod`, `model.nombre`, `model.cantidadHoras` ???
    // Wait, in my Repository implementation I accessed `model.cantidadHoras`.
    // If I define `cantidad_horas` in `init`, checking `sequelize` docs, the property on the instance will be `cantidad_horas` unless I map it.
    // `sequelize` doesn't automatically camelCase unless configured.
    // The model `CursoModel` I just wrote in this file has `declare cantidad_horas`.
    // So the Repository MUST use `cantidad_horas` (snake_case) or I should alias it in the model definition.
    // Previous `CursoModel` using `sequelize-typescript` allowed mapping `field: 'cantidad_horas'` to property `cantidadHoras`.
    // Standard sequelize `init`:
    // I can define attributes as `cantidadHoras: { type: ..., field: 'cantidad_horas' }`.
    // Let's do that to keep the Repository consistent and clean.
}

CursoModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(250),
            allowNull: false,
        },
        cupo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        },
        cantidadHoras: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
            field: 'cantidad_horas',
        },
        medioInscripcion: {
            type: DataTypes.STRING(15),
            allowNull: false,
            field: 'medio_inscripcion',
        },
        plataformaDictado: {
            type: DataTypes.STRING(15),
            allowNull: false,
            field: 'plataforma_dictado',
        },
        tipoCapacitacion: {
            type: DataTypes.STRING(15),
            allowNull: false,
            field: 'tipo_capacitacion',
        },
        area: {
            type: DataTypes.STRING(15),
            allowNull: false,
        },
        esVigente: {
            type: DataTypes.TINYINT,
            defaultValue: 1,
        },
        tieneEventoCreado: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'tiene_evento_creado',
        },
        esAutogestionado: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'es_autogestionado',
        },
        tieneRestriccionEdad: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'tiene_restriccion_edad',
        },
        tieneRestriccionDepartamento: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'tiene_restriccion_departamento',
        },
        publicaPcc: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'publica_pcc',
        },
        tieneCorrelatividad: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'tiene_correlatividad',
        },
        numeroEvento: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'numero_evento',
        },
        estaMaquetado: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'esta_maquetado',
        },
        estaConfigurado: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'esta_configurado',
        },
        aplicaSincronizacionCertificados: {
            type: DataTypes.TINYINT,
            defaultValue: 0,
            field: 'aplica_sincronizacion_certificados',
        },
        urlCurso: {
            type: DataTypes.STRING(500),
            allowNull: true,
            field: 'url_curso',
        },
    },
    {
        sequelize,
        tableName: 'cursos',
        timestamps: false,
    }
);
