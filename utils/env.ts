export function getRequiredEnv(key: string): string {
    const value = process.env[key];

    if (!value || value.trim() === '') {
        throw new Error(`Environment variable ${key} is missing or empty`);
    }

    return value;
}
