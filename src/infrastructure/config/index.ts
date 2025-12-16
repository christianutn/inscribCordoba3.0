import * as dotenv from 'dotenv';
import path from 'path';

// Load .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

interface DBConfig {
    database: string;
    username: string;
    password: string;
    host: string;
    port: number;
}

interface AppConfig {
    env: string;
    port: number;
    db: DBConfig;
    isRedGobierno: boolean;
    salt: number;
}

const getEnvVar = (name: string): string => {
    const value = process.env[name];
    if (value === undefined || value === null) {
        throw new Error(`CRITICAL ERROR: Environment variable ${name} is missing`);
    }
    return value;
};

const getEnvNumber = (name: string): number => {
    const value = getEnvVar(name);
    const num = Number(value);
    if (isNaN(num)) {
        throw new Error(`CRITICAL ERROR: Environment variable ${name} must be a number`);
    }
    return num;
};

const getEnvBoolean = (name: string): boolean => {
    const value = process.env[name]; // Don't throw if missing, default/handle logic or strict
    // User requested fail-fast for critical. Assuming 'ES_RED_GOBIERNO' is critical? 
    // Let's treat it as optional or strict based on typical needs. 
    // Given the prompt "lanzar error si una variable crítica falta", I will stick to getEnvVar for criticals.
    // 'ES_RED_GOBIERNO' might be 'si'/'no' based on prompt.
    if (!value) return false;
    return value.toLowerCase() === 'si' || value.toLowerCase() === 'true' || value === '1';
};

// SALT
const getEnvSalt = (name: string): number => {
    const value = getEnvVar(name);
    const num = Number(value);
    if (isNaN(num)) {
        throw new Error(`CRITICAL ERROR: Environment variable ${name} must be a number`);
    }
    return num;
};

// Map based on user provided vars:
// DB_NAME_DESARROLLO, DB_USER_DESARROLLO, etc.
// NODE_ENV, PORT

export const config: AppConfig = {
    env: getEnvVar('NODE_ENV'),
    port: getEnvNumber('PORT'),
    db: {
        database: getEnvVar('DB_NAME_DESARROLLO'),
        username: getEnvVar('DB_USER_DESARROLLO'),
        password: getEnvVar('DB_PASSWORD_DESARROLLO'),
        host: getEnvVar('DB_HOST_DESARROLLO'),
        port: getEnvNumber('DB_PORT_DESARROLLO'),
    },
    isRedGobierno: getEnvBoolean('ES_RED_GOBIERNO'),
    salt: getEnvSalt('SALT'),
};
