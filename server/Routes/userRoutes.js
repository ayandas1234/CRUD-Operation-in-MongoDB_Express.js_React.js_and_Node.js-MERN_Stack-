import express from "express"

import { create, deleteUser, getAllUsers, getUserById, update } from "../Controller/userController.js"

const router = express.Router();

router.post('/user', create);

router.get('/users', getAllUsers);

router.get('/users/:id', getUserById);

router.put('/update/users/:id', update);

router.delete('/delete/users/:id', deleteUser);

export default router;