import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'estados_instancias' table.
 */
export class EstadoInstanciaModel extends Model {
    /**
     * Unique code for the EstadoInstancia. Primary Key.
     */
    declare cod: string;

    /**
     * Description of the EstadoInstancia.
     */
    declare descripcion: string | null;
}

EstadoInstanciaModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.STRING(45),
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'estados_instancias',
        timestamps: false,
    }
);
