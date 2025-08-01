import dotenv from 'dotenv';
dotenv.config();

import server from './src/index.js'; // ✅ CORRECT relative path

const PORT = process.env.PORT || 5050;

server.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
    // console.log(`🌱 Environment: ${process.env.JWT_SECRET || 'development'}`);
    // console.log(`🌱 Environment: ${process.env.DB_URL}`);
    // console.log(`🌱 Environment: ${process.env.NODE_ENV || 'development'}`);
    // console.log(`🌱 Environment: ${process.env.GEMINI_API_KEY}`);

});
