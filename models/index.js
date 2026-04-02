import { connect } from "mongoose";

export default async function MongoConnect() {
    try {
        await connect("mongodb://127.0.0.1:27017/express-auth")
        console.log('database connected 😊')
    
    } catch (error) {
        console.log(error);
        
    }
    
}