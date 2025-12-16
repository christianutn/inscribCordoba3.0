import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../sequelize';

export class CategoriaChatbotModel extends Model {
    declare id: number;
    declare nombre: string;
}

CategoriaChatbotModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
    },
    {
        sequelize,
        tableName: 'categoria_chatbot',
        timestamps: false,
    }
);
