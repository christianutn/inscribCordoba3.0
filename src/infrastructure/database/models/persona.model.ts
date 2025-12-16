import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class PersonaModel extends Model {
    declare cuil: string;
    declare nombre: string;
    declare apellido: string;
    declare mail: string | null;
    declare celular: string | null;
}

PersonaModel.init(
    {
        cuil: {
            type: DataTypes.STRING(11),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        apellido: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        mail: {
            type: DataTypes.STRING(100),
            allowNull: true,
            unique: true,
        },
        celular: {
            type: DataTypes.STRING(10),
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'personas',
        timestamps: false,
    }
);
