import express from "express";
import { createChat,getChats,getChatById,updateMembers } from "../controllers/chatControllers.js";

const router = express.Router();

router.post('/',createChat);
router.get('/',getChats);
router.get('/:id',getChatById);
router.put('/:id/members',updateMembers);

export default router;

