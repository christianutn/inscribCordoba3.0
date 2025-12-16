import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'medios_inscripcion' table.
 */
export class MedioInscripcionModel extends Model {
    /**
     * Unique code for the MedioInscripcion. Primary Key.
     */
    declare cod: string;

    /**
     * Name of the MedioInscripcion.
     */
    declare nombre: string | null;

    /**
     * Indicates if the MedioInscripcion is currently active.
     */
    declare esVigente: boolean | null;
}

MedioInscripcionModel.init(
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
        tableName: 'medios_inscripcion',
        timestamps: false,
    }
);
