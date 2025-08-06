/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

/**
 * Configuration interface.
 */
interface Config {
    dbConnectionString: string;
    port: number;
    jwtSecret: string;
}

/**
 * Loads and validates application configuration.
 * @returns The application configuration.
 */
export function loadConfig(): Config {
    const dbConnectionString = process.env.DB_CONNECTION_STRING;
    const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
    const jwtSecret = process.env.JWT_SECRET || 'supersecret';

    if (!dbConnectionString) {
        throw new Error('DB_CONNECTION_STRING is not set');
    }

    return { dbConnectionString, port, jwtSecret };
}
