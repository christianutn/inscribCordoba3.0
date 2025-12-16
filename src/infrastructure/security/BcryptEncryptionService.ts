import * as bcrypt from 'bcrypt';
import { IEncryptionService } from '../../domain/interfaces/IEncryptionService';
import { injectable } from 'tsyringe';

@injectable()
export class BcryptEncryptionService implements IEncryptionService {
    private readonly SALT_ROUNDS = 10;

    /**
     * Hashes a plain text string using bcrypt.
     * @param plain The plain text string to hash.
     * @returns A promise that resolves to the hashed string.
     */
    async hash(plain: string): Promise<string> {
        return bcrypt.hash(plain, this.SALT_ROUNDS);
    }

    /**
     * Compares a plain text string with a hashed string using bcrypt.
     * @param plain The plain text string.
     * @param hashed The hashed string.
     * @returns A promise that resolves to true if they match, false otherwise.
     */
    async compare(plain: string, hashed: string): Promise<boolean> {
        return bcrypt.compare(plain, hashed);
    }
}
