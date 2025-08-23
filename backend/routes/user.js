import express from 'express';

import { getUser, updateUser,addContact,getAllUsers } from '../controllers/userController.js';

const router = express.Router();

router.get("/:id",getUser);
router.get("/:id",updateUser);
router.get("/:id/contacts",addContact);
router.get("/",getAllUsers);

export default router;