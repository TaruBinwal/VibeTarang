import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Message from '../models/Message.js';

export const registerUser = async (req,res) => {
  try {
    const { userName, email, password} = req.body;
    // check if user already exits 
     const existingUser = await User.findOne({email});
     if(existingUser) return res.status(400).json({message:"Email Alredy registerd"});

     //Hash Password
     const salt = await bcrypt.genSalt(10);
     const passwordHash = await bcrypt.hash(password,salt);
     
     // Create user and save 

     const newUser = new User({
      userName,
      email,
      passwordHash,
      profilePictureUrl : '',
      statusMessage: '',
      contacts:[],
      settings: {theme:'system', Notifications: true},
     });

  await newUser.save();
 
   return res.status(201).json({message:"User registerd successfully"});

  } catch (error) {
     res.status(500).json({ error: error.message });
  }
};

export const loginUser = async ( req, res) => {
  try {
    const {email , password} = req.body;
    //Find user by email 
     const user = await User.findOne({email});
     if(!user) {
      console.log(`Validation failed: user not found for email ${email}`);
      return res.status(400).json({ message: 'Invalid credentials'});}
     //Compare password hashes

     const isMatch = await bcrypt.compare(password,user.passwordHash);
     if(!isMatch) {
      console.log(`Login failed - incorrect password for user: ${email}`);
      return res.status(400).json({message:'Invalid credentials'});}

     //Generate JWT token 

     const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'});

     return res.status(201).json({
      token,
      user:{
        id:user._id,
        userName:user.userName,
        email:user.email,
        profilePictureUrl: user.profilePictureUrl,
        statusMessage:user.statusMessage,
        settings:user.settings
      }
     });



  } catch (error) {
    console.log(error.message);
  return  res.status(500).json({ error: error.message });
  }
}


