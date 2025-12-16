import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

/**
 * Sequelize Model for the 'roles_tutor' table.
 */
export class RolTutorModel extends Model {
    /**
     * Unique code for the RolTutor. Primary Key.
     */
    declare cod: string;

    /**
     * Name of the RolTutor.
     */
    declare nombre: string | null;
}

RolTutorModel.init(
    {
        cod: {
            type: DataTypes.STRING(15),
            primaryKey: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: true,
            unique: true, // Note: Architecture mentions KEY `UQ_Nombre` (`nombre`), implying uniqueness or just an index. Assuming index based on KEY but typically names are unique.
        },
    },
    {
        sequelize,
        tableName: 'roles_tutor',
        timestamps: false,
    }
);
