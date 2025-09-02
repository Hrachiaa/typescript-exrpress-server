import express from 'express';
import UserController from '../controller/UserController';
const router = express.Router();

router.post('/', UserController.createUser);
router.get('/', UserController.getUsers);
router.get('/:id', UserController.getOneUser);
router.delete('/:id', UserController.deleteUser);

export default router;
