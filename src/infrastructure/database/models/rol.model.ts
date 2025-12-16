import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class RolModel extends Model {
    declare cod: string;
    declare nombre: string;
}

RolModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'roles',
        timestamps: false,
    }
);
