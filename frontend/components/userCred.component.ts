export class userCredentials {
    constructor(
        public readonly email: string,
        public readonly password: string,
    ) {}

    static fromEnv(): userCredentials {
        process.loadEnvFile(new URL('../.env', import.meta.url));

        const email = process.env.EMAIL;
        const password = process.env.PASSWORD;

        if (!email || !password) {
            throw new Error('Missing EMAIL or PASSWORD in .env');
        }

        return new userCredentials(email, password);
    }
}