import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class TipoCertificacionModel extends Model {
    declare cod: string;
    declare descripcion: string;
}

TipoCertificacionModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'tipos_certificacion',
        timestamps: false,
    }
);
