import Chat from "../models/Chat.js";
import Message from "../models/Message.js";

// Send a new message

// Send a new message

export const sendMessage = async (req,res)=> {
  try {
    const {chat,sender,content,type,fileUrl} = req.body;
    const message = new Message({chat,sender,content,type,fileUrl});
    await message.save();
     // Optionally, push the message reference into the corresponding chat
     await Chat.findByIdAndUpdate(chat, { $push: { messages: message._id } });

     return res.status(201).json({message:"Message sent", messages:message._id});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get all messages in a chat

export const getMessages = async (req,res) => {
  try {
    const { chatId} = req.params;
    const message = await Message.find({chat:chatId}).populate('sender', 'userName profilePictureUrl').sort({
      timeStamp:1
    }); // oldest first
    return res.json(message);
  } catch (error) {
    res.status(500).json({error:error.message});
  }
};


