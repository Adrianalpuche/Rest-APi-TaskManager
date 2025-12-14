import mongoose from "mongoose";

const schema = mongoose.Schema;

const taskSchema = new schema({
  titulo: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  estado: {
    type: String,
    enum: ["pendiente", "progreso", "completada"],
    default: "pendiente",
    required: true,
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref:'user'
  }
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
