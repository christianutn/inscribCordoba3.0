import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';


export class AreaModel extends Model {
    declare cod: string;
    declare nombre: string | null;
    declare ministerio: string | null;
    declare esVigente: boolean | null;
}

AreaModel.init(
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
        ministerio: {
            type: DataTypes.STRING(15),
            allowNull: false,
            references: {
                model: 'ministerios',
                key: 'cod',
            },
        },
        esVigente: {
            type: DataTypes.TINYINT, // tinyint(1)
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'areas',
        timestamps: false,
    }
);


