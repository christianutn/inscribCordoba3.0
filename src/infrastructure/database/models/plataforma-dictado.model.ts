import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'plataformas_dictado' table.
 */
export class PlataformaDictadoModel extends Model {
    /**
     * Unique code for the PlataformaDictado. Primary Key.
     */
    declare cod: string;

    /**
     * Name of the PlataformaDictado.
     */
    declare nombre: string | null;

    /**
     * Indicates if the PlataformaDictado is currently active.
     */
    declare esVigente: boolean | null;
}

PlataformaDictadoModel.init(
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
        tableName: 'plataformas_dictado',
        timestamps: false,
    }
);
