import mongoose, { model, Types } from "mongoose";
import { Schema} from "mongoose"

const userschema = new Schema({
  username : {type : String , unique : true} ,
  password : String
})

const contenttype = ["tweeter" , "youtube" , "linkedin"] ;
const contentschema = new Schema ({
  link : {type : String , require : true} ,
  type : {type : String , enum : contenttype , require : true}, 
  title : {type : String , require : true} ,
  userId : {type : Schema.ObjectId , ref : "user" , require : true}

})

const linksschema = new Schema ({
  hash : String ,
  userId : {type : Types.ObjectId , ref : "user" , require : true , unique : true}  
})

export const Usermodel = model('user' , userschema) ;
export const contentmodel = model('content' , contentschema) ;
export const linkmodel = model("links" , linksschema) ;