import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'tipos_capacitacion' table.
 */
export class TipoCapacitacionModel extends Model {
    /**
     * Unique code for the TipoCapacitacion. Primary Key.
     */
    declare cod: string;

    /**
     * Name of the TipoCapacitacion.
     */
    declare nombre: string | null;

    /**
     * Indicates if the TipoCapacitacion is currently active.
     */
    declare esVigente: boolean | null;
}

TipoCapacitacionModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        esVigente: {
            type: DataTypes.TINYINT, // tinyint(1)
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'tipos_capacitacion',
        timestamps: false,
    }
);
