import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  clerlId:{
    type: String,
    required: true,
    unique: true
  },
  Firstname: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  profilepic: {
    type: String,
    default: "",
  }
},{
  timestamp: true
},
);
const User = mongoose.model("User", userSchema);
export default User;