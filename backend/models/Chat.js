import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema({
name:{type:String,},
isGroup:{type:Boolean, default:false},
members:[{type:mongoose.Schema.Types.ObjectId, ref:"User"}],
admins:[{type:mongoose.Schema.Types.ObjectId, ref:"User"}],
messages:[{type:mongoose.Schema.Types.ObjectId, ref: "Message"}],
createdAt:{type:Date,default:Date.now},
updateAt:{type:Date,default:Date.now}
});

export default mongoose.model("Chat", ChatSchema);
