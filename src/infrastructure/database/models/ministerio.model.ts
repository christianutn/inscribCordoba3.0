import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class MinisterioModel extends Model {
    declare cod: string;
    declare nombre: string | null;
    declare esVigente: boolean | null;
}

MinisterioModel.init(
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
        esVigente: {
            type: DataTypes.TINYINT, // tinyint(1)
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'ministerios',
        timestamps: false,
    }
);
