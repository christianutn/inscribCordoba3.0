import { CategoriaChatbot } from '../entities/categoria-chatbot.entity';

export interface ICategoriaChatbotRepository {
    findAll(): Promise<CategoriaChatbot[]>;
    findById(id: number): Promise<CategoriaChatbot | null>;
    create(categoria: CategoriaChatbot): Promise<CategoriaChatbot>;
    update(categoria: CategoriaChatbot): Promise<void>;
    delete(id: number): Promise<void>;
    findByNombre(nombre: string): Promise<CategoriaChatbot | null>;
}
