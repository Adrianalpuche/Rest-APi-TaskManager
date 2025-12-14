import express  from 'express';
import * as adminController from '../controllers/admin.js';
import { auth } from "../middlewares/auth.js";


const router = express.Router();

router.get('/tasks', auth, adminController.getTasks);
router.post('/tasks', auth, adminController.postTask);
router.put('/task/:id', auth, adminController.updateTask);
router.delete('/task/:id', auth, adminController.deleteTask);


export default router;