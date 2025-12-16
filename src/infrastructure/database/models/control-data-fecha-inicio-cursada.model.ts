import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class ControlDataFechaInicioCursadaModel extends Model {
    declare id: number;
    declare maximoCursosXMes: number;
    declare maximoCuposXMes: number;
    declare maximoCuposXDia: number;
    declare mesBloqueado: number | null;
    declare maximoCursosXDia: number;
    declare maximoAcumulado: number;
}

ControlDataFechaInicioCursadaModel.init(
    {
        id: {
            type: DataTypes.TINYINT,
            primaryKey: true,
            allowNull: false,
            defaultValue: 1,
        },
        maximoCursosXMes: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        maximoCuposXMes: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        maximoCuposXDia: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        mesBloqueado: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        maximoCursosXDia: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        maximoAcumulado: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'control_data_fecha_inicio_cursada',
        timestamps: false,
    }
);
