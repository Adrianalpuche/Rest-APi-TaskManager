import mongoose from "mongoose";

const schema = mongoose.Schema;

const userSchema = new schema({
    email: { 
        type: String, 
        unique: true ,
        require:true
    },
    password: {
        type: String, 
        require:true
    } 
  });

const User = mongoose.model("User", userSchema);

export default User;