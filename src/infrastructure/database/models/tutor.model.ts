import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';
import { PersonaModel } from './persona.model';
import { AreaModel } from './area.model';

export class TutorModel extends Model {
    declare cuil: string;
    declare area: string;
    declare esReferente: string | null;

    // Associations
    declare Persona?: PersonaModel;
    declare Area?: AreaModel;
}

TutorModel.init(
    {
        cuil: {
            type: DataTypes.STRING(11),
            primaryKey: true,
            allowNull: false,
            references: {
                model: 'personas',
                key: 'cuil',
            },
        },
        area: {
            type: DataTypes.STRING(15),
            allowNull: true,
            references: {
                model: 'areas',
                key: 'cod',
            },
        },
        esReferente: {
            type: DataTypes.CHAR(1),
            allowNull: true,
        },
    },
    {
        sequelize,
        tableName: 'tutores',
        timestamps: false,
    }
);
