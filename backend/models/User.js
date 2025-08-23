import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
userName: {type:String, unique:true, required: true},
email:{ type: String, unique: true,required:true},
passwordHash:{type:String, requird: true},
profilePictureUrl: String,
statusMessage:{type:String , default: ''},
contacts:[{type:mongoose.Schema.Types.ObjectId, ref:'User'}],
settings:{
  theme:{type:String, enum:['light','dark','system'], default:'system'},
  notification:{type:Boolean, default:true},
},

}, {timestamps: true});

export default mongoose.model('User', userSchema);
