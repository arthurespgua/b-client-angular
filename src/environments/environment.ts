// Helper to safely access process.env in both browser and server contexts
const getEnvVar = (key: string, defaultValue: string): string => {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return process.env[key];
    }
    return defaultValue;
};

export const environment = {
    production      : false,
    apiUrl          : getEnvVar('API_URL', 'http://localhost:3000/api/v1'),
    tokenKey        : getEnvVar('TOKEN_KEY', 'auth_token'),
    tokenExpiration : parseInt(getEnvVar('TOKEN_EXPIRATION', '86400000')), // 24 hours in milliseconds
};
