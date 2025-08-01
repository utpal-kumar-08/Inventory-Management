import dotenv from 'dotenv';
dotenv.config();

<<<<<<< HEAD
const processEnvironmentVariable = () => {
    return process.env;
};

const processEnvVar = processEnvironmentVariable();
=======
const processEnvVar = {
    DB_URL: process.env.DB_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    PORT: process.env.PORT || 5050,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY
};

>>>>>>> master
export default processEnvVar;