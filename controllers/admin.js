import Task from "../models/task.js";

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find({user:req.userId});
    res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener la tarea" });
  }
};

export const postTask = async (req, res, next) => {
  try {
    const { titulo, descripcion, estado } = req.body;

    const task =  new Task({
      titulo: titulo,
      descripcion: descripcion,
      estado: estado,
      user: req.userId
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Error al crear la tarea" });
  }
};

export const updateTask = async (req, res, next) => {
  try {
  
    const { titulo, descripcion, estado } = req.body;
    const updateT = await Task.findOneAndUpdate(
      {_id: req.params.id, user:req.userId},
      {
        titulo,
        descripcion,
        estado,
      },
      {
        new: true,
      }
    );

    if (!updateT) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    return res.status(200).json(updateT);
  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar la tarea" });
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user:req.userId});

    if (!task) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Error al eliminar la tarea" });
  }
};
