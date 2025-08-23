import Chat from "../models/Chat.js";
import User from "../models/User.js";

//create a new chat or group

export const createChat = async (req, res)=> {
  try {
    const {name, isGroup, members, admins} = req.body;
    const chat = new Chat({name,isGroup,members,admins});
    await chat.save();
    return res.status(201).json({message:"Chat created ", chat});
  } catch (error) {
    res.status(500).json({error: "error.message"});
  }
};

// get all chats for a user 

export const getChats = async (req, res) => {
  try {
    const userId= req.query.userId;
    const chats = await Chat.find({members:userId}).populate('members','userName profilrPictureUrl').populate('admins','userName').select('-messages');
    return res.json(chats);
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
};

//get chat details by id

export const getChatById = async ( req,res)=> {
  try {
    const chat = await Chat.findById(req.params.id).populate('members',userName).populate('admins','userName');
    if(!chat) return res.status(404).json({message:"Chat not found"});
    return res.json(chat);
  } catch (error) {
      res.status(500).json({ error: error.message });
  }
};

// Update members in a group chat

export const updateMembers = async (req,res)=> {
  try {
    const {members,admins} = req.body;
    const updatedChat = await Chat.findByIdAndUpdate(
      req.params.id,
      {members,admins},
      {new:true}
    ).populate('members','userName').populate('admins','userName');
    if(!updatedChat) return res.status(404).json({message:'Chat not found'});
    return res.json({message:'Chat members updated',updatedChat});
  } catch (error) {
    res.status(500).json({error:error.message});
  }
};
