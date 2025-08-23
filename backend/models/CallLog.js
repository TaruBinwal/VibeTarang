import mongoose from "mongoose";

const CallLogSchema = new mongoose.Schema({
  participants: [{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
  initiatedBy:{type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  chat:{type:mongoose.Schema.Types.ObjectId, ref:'Chat'},
  callType: {type:String,enum:['audio', 'video'], required: true},
  startedAt: {type:Date,default:Date.now},
  endAt:{type:Date},
  status:{type:String, enum:['missed','comleted','declined'], default:'completed'}
});

export default mongoose.model("callLog",CallLogSchema);
