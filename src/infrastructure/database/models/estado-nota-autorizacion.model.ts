import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'estados_notas_autorizacion' table.
 */
export class EstadoNotaAutorizacionModel extends Model {
    /**
     * Unique code for the EstadoNotaAutorizacion. Primary Key.
     */
    declare cod: string;

    /**
     * Name of the EstadoNotaAutorizacion.
     */
    declare nombre: string;
}

EstadoNotaAutorizacionModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(45),
            allowNull: false,
            unique: true,
        },
    },
    {
        sequelize,
        tableName: 'estados_notas_autorizacion',
        timestamps: false,
    }
);
