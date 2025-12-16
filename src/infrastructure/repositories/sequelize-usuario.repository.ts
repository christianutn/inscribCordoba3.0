import { injectable } from 'tsyringe';
import { IUsuarioRepository } from '../../domain/interfaces/IUsuarioRepository';
import { Usuario } from '../../domain/entities/usuario.entity';
import { UsuarioModel } from '../database/models/usuario.model';
import { DatabaseError } from 'sequelize';
import { PersonaModel } from '../database/models/persona.model';
import { Persona } from '../../domain/entities/persona.entity';

@injectable()
export class SequelizeUsuarioRepository implements IUsuarioRepository {
    /**
     * Saves a new Usuario entity.
     * @param usuario The Usuario entity to save.
     * @returns A promise that resolves to the saved Usuario.
     */
    async create(usuario: Usuario): Promise<Usuario> {
        try {
            await UsuarioModel.create({
                cuil: usuario.cuil,
                contrasenia: usuario.contrasenia,
                rol: usuario.rol,
                area: usuario.area,
                activo: usuario.activo,
            });
            return usuario;
        } catch (error) {
            if (error instanceof DatabaseError) {
                throw new Error(`Error creating usuario: ${error.message}`);
            }
            throw error;
        }
    }

    /**
     * Finds a Usuario by its CUIL.
     * @param cuil The CUIL to search for.
     * @returns A promise that resolves to the Usuario if found, or null otherwise.
     */
    async findByCuil(cuil: string): Promise<Usuario | null> {
        const model = await UsuarioModel.findByPk(cuil, {
            include: [{ model: PersonaModel, as: 'Persona' }],
        });
        if (!model) {
            return null;
        }
        return Usuario.restore(
            model.cuil,
            model.contrasenia,
            model.rol,
            model.area,
            model.activo,
            model.Persona
                ? Persona.create(
                    model.Persona.cuil,
                    model.Persona.nombre,
                    model.Persona.apellido,
                    model.Persona.mail,
                    model.Persona.celular
                )
                : null
        );
    }

    async findAll(): Promise<Usuario[]> {
        const models = await UsuarioModel.findAll({
            include: [{ model: PersonaModel, as: 'Persona' }],
        });
        return models.map((model) =>
            Usuario.restore(
                model.cuil,
                model.contrasenia,
                model.rol,
                model.area,
                model.activo,
                model.Persona
                    ? Persona.create(
                        model.Persona.cuil,
                        model.Persona.nombre,
                        model.Persona.apellido,
                        model.Persona.mail,
                        model.Persona.celular
                    )
                    : null
            )
        );
    }
}
