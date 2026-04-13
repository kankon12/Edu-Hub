import 'dotenv/config'; 

interface EnvConfig {
    PORT: string;
    DATABASE_URL: string;
    BETTER_AUTH_SECRET: string;
    BETTER_AUTH_URL: string; 
    NODE_ENV: string; 
}

const loadEnv = (): EnvConfig => {
    
    const requiredEnv = [
        'PORT',
        'DATABASE_URL',
        'BETTER_AUTH_SECRET',
        'BETTER_AUTH_URL',
        'NODE_ENV'
    ];

    requiredEnv.forEach((env) => {
        if (!process.env[env]) {
            throw new Error(`Environment variable ${env} is required but not defined.`);
        }
    });

    return {
        PORT: process.env.PORT as string, 
        DATABASE_URL: process.env.DATABASE_URL as string,
        BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET as string,
        BETTER_AUTH_URL: process.env.BETTER_AUTH_URL as string,
        NODE_ENV: process.env.NODE_ENV as string
    };
};

export const envConfig = loadEnv();