import { Schema,model } from "mongoose";

const UserSchema = new Schema({
    email: { type: String, required: true, unique: true, trim:true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    address: {type: String, trim: true}
   
},{
    timestamps: true
})

const User = model("User", UserSchema);

export default User;