import express from 'express';
import connectDB from './database/database.js';
import taskRouter from './routes/task.js';
import authRoutes from "./routes/auth.js";
import dotenv from 'dotenv';
import User from "./models/user.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/auth", authRoutes);
app.use( taskRouter);

connectDB();


const createDefaultUser = async () => {
    try {
      const existingUser = await User.findOne({ email: "admin@task.com" });
      if (!existingUser) {
        const user = new User({
          email: "admin@task.com",
          password: "123456", // para examen está bien así
        });
        await user.save();
        console.log("Usuario fijo creado: admin@task.com / 123456");
      } else {
        console.log("Usuario fijo ya existe");
      }
    } catch (err) {
      console.error("Error al crear usuario fijo:", err);
    }
  };

createDefaultUser();

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log('Servidor corriendo en http://localhost:${port}')
})