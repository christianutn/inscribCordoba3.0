import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';
import { PersonaModel } from './persona.model';

export class UsuarioModel extends Model {
    declare cuil: string;
    declare contrasenia: string;
    declare rol: string;
    declare area: string | null;
    declare activo: boolean;
    declare Persona?: PersonaModel;
}

UsuarioModel.init(
    {
        cuil: {
            type: DataTypes.STRING(11),
            primaryKey: true,
            allowNull: false,
            references: {
                model: 'personas',
                key: 'cuil',
            },
        },
        contrasenia: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        rol: {
            type: DataTypes.STRING(15),
            allowNull: false,
            // Assuming 'roles' table exists or will exist, but for now we map just the field.
            // references: { model: 'roles', key: 'cod' } 
        },
        area: {
            type: DataTypes.STRING(15),
            allowNull: true,
            references: {
                model: 'areas',
                key: 'cod',
            },
        },
        activo: {
            type: DataTypes.TINYINT, // 1 or 0
            defaultValue: 1,
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'usuarios',
        timestamps: false,
    }
);
