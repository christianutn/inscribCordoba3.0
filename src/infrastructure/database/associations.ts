import { AreaModel } from './models/area.model';
import { MinisterioModel } from './models/ministerio.model';
import { PersonaModel } from './models/persona.model';
import { UsuarioModel } from './models/usuario.model';
import { TutorModel } from './models/tutor.model';
import { InstanciaModel } from './models/instancia.model';

export const initializeAssociations = () => {
    AreaModel.belongsTo(MinisterioModel, {
        foreignKey: 'ministerio',
        targetKey: 'cod',
        as: 'Ministerio',
    });

    MinisterioModel.hasMany(AreaModel, {
        foreignKey: 'ministerio',
        sourceKey: 'cod',
        as: 'Areas',
    });

    UsuarioModel.belongsTo(PersonaModel, {
        foreignKey: 'cuil',
        targetKey: 'cuil',
        as: 'Persona',
    });

    TutorModel.belongsTo(PersonaModel, {
        foreignKey: 'cuil',
        targetKey: 'cuil',
        as: 'Persona',
    });

    TutorModel.belongsTo(AreaModel, {
        foreignKey: 'area',
        targetKey: 'cod',
        as: 'Area',
    });
};
