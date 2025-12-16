import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class DepartamentoModel extends Model {
    declare id: number;
    declare nombre: string;
}

DepartamentoModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        nombre: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'departamentos',
        timestamps: false,
    }
);
