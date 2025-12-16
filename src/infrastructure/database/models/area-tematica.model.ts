import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class AreaTematicaModel extends Model {
    declare cod: string;
    declare descripcion: string;
}

AreaTematicaModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.STRING(250),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'areas_tematicas',
        timestamps: false,
    }
);
