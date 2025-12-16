export interface IEncryptionService {
    /**
     * Hashes a plain text string.
     * @param plain The plain text string to hash.
     * @returns A promise that resolves to the hashed string.
     */
    hash(plain: string): Promise<string>;

    /**
     * Compares a plain text string with a hashed string.
     * @param plain The plain text string.
     * @param hashed The hashed string.
     * @returns A promise that resolves to true if they match, false otherwise.
     */
    compare(plain: string, hashed: string): Promise<boolean>;
}
