import CallLog from "../models/CallLog.js";
import Message from "../models/Message.js";


//log a call entry 
export const logCall = async (req,res) => {
  try {
    const {chat,caller,calle,callType,duration} = req.body;
    const callLog = new CallLog({chat,calle,caller,callType,duration});
    await callLog.save();
    return res.status(201).json({message:"Call logged successfully", callLog});

  } catch (error) {
    return res.status(500).json({error:error.message});
  }
};

//Get call history for user 

export const getCallLogs = async (req,res) => {
  try {
    const {userId} = req.params;
    //find  callLogs where user is a caller or callee
    const callLogs = await CallLog.find({
      $or:[{caller:userId},{callee:userId}]
    }).sort({createdAt:-1});
    
    return res.json({callLogs});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

