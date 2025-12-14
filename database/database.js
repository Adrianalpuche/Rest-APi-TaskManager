import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Se ha conectado MongoDB")
        
    } catch (error) {
        console.log("Error al conectar:", error);
        
    }
}

export default connectDB;
