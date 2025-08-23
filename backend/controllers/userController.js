import User from "../models/User.js";


// Get User Profile by Id 

export const getUser = async ( req, res) => {
 try {
  const user = await User.findById(req.params.id).select('-passwordHash');
  if(!user) return res.status(404).json({message:'User not found'});
  return res.json(user);
 } catch (error) {
  res.status(500).json({error: error.message});
 }
};

//Update user profile

export const updateUser = async ( req,res) => {
  try {
    const { statusMessage, profilePictureUrl, settings} = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {statusMessage, profilePictureUrl, settings},
      {new:true}).select('-passwordHash');
       
      if(!updateUser) return res.status(404).json({message: 'User not found'});
      return res.status(200).json({message:"Updated",updatedUser});
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

  // Add a contact to User 

  export const addContact = async ( req, res)=> {
    try {
      const { contactId} = req.body;
      const user = await User.findById(req.params.id);
      if(!user) return res.status(404).json({message:"User not found"});
      
      if(!user.contacts.includes(contactId)){
        user.contacts.push(contactId);
        await user.save();
      }
      return res.json({message: "Contact added ", contacts:user.contacts});
    } catch (error) {
      
    }
  };

  // Get all users ( for search/autoComplete)

  export const getAllUsers = async (req, res) => {
    try {
      const users = await User.find().select('_id userName email profilePictureUrl statusMessage');
      return res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
