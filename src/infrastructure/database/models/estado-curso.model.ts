import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'estados_cursos' table.
 */
export class EstadoCursoModel extends Model {
    /**
     * Unique code for the EstadoCurso. Primary Key.
     */
    declare codigo: string;

    /**
     * Description of the EstadoCurso.
     */
    declare descripcion: string;
}

EstadoCursoModel.init(
    {
        codigo: {
            type: DataTypes.STRING(10),
            primaryKey: true,
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.STRING(45),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'estados_cursos',
        timestamps: false,
    }
);
