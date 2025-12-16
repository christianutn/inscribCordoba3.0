import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class AvisoModel extends Model {
    declare id: number;
    declare titulo: string;
    declare contenido: string;
    declare icono: string;
    declare visible: boolean;
    declare created_at: Date;
}

AvisoModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        titulo: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        contenido: {
            type: DataTypes.TEXT('medium'),
            allowNull: false,
        },
        icono: {
            type: DataTypes.STRING(5),
            allowNull: false,
        },
        visible: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
        },
    },
    {
        sequelize,
        tableName: 'avisos',
        timestamps: false,
    }
);
