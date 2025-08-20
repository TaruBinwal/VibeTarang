import mongoose from "mongoose";


const MessageSchema = new mongoose.Schema({
  chat:{type:mongoose.Schema.Types.ObjectId, ref:"Chat", required:true},
  sender:{type:mongoose.Schema.Types.ObjectId,ref:'User', required: true},
  content:{type:String},
  type:{type:String, enum:['text', 'image', 'file', 'audio','video'], default:'text'},
  fileUrl:{type:String},
  status:{type:String, enum:['sent','delivered', 'read', ], default:'sent'},
  timeStamp: {type:Date,default:Date.now}
});

export default mongoose.model("Message",MessageSchema);