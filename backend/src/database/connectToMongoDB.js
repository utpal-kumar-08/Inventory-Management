import mongoose from "mongoose";
import processEnvVar from "../utils/processEnvVariable.js";


<<<<<<< HEAD
const DB_URL = processEnvVar.DB_URL;
=======
//const DB_URL = processEnvVar.DB_URL;
>>>>>>> master

// connect to database using mongoose ODM
const connectToMongoDB = async() => {
    try {
<<<<<<< HEAD
        const dbInstance = await mongoose.connect(DB_URL);
=======
        const dbInstance = await mongoose.connect(processEnvVar.DB_URL);
>>>>>>> master
        console.log("Mongodb connected.");
    } catch (error) {
        console.log(error);
    }
};


export default connectToMongoDB;