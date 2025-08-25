import express, { response } from "express" ;
import mongoose from "mongoose";
import cors from "cors" ;
import { contentmodel, linkmodel, Usermodel } from "./db";
import {Authentication} from "./auth"
import jwt from "jsonwebtoken"
import { hashlink } from "./util";
import "dotenv/config" ;
const app = express() ;
app.use(express.json()) ;

let corsOptions = {
  "origin": "http://localhost:5173",
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 204
}
app.use(cors(corsOptions))


app.post('/api/v1/signup' , async (req , res) => {
  const {username , password} = req.body ;
  const response = await Usermodel.create({
    username : username ,
    password : password
  })

  if (response) {
    res.json({
      message : "Signup Done"
    })
  }
})

app.post('/api/v1/signin' , async(req , res) => {
  const {username , password} = req.body ;
  const response = await Usermodel.findOne({
    username : username ,
    password : password
  })
  if (response){
    const JWT_SECRET:string = process.env.JWT_SECRET as string
    const token = jwt.sign(username , JWT_SECRET) ;
    res.json({
      token : token ,
      message : "You are logedin"
    })
  }
   else{
      res.json({
        message : "incorrect username or password"
      })
    }
})

app.post('/api/v1/content' , Authentication , async(req , res) => {
  const {type , link , title } = req.body ;
  //@ts-ignore
  const userId = req.userId
  const response = await contentmodel.create({
    type : type ,
    link : link ,
    title : title ,
    userId : userId
  })

  if (response){
    res.json({
      message : "Post created successfully"
    })
  }
  else{
    res.json({
      message : "something went wrong"
    })
  }
})

app.get("/api/v1/content" ,Authentication , async(req , res) => {
  const response = await contentmodel.find({
    //@ts-ignore
    userId : req.userId
  }).populate("userId" , "username")

  res.json({
    "contents" : response
  })
})

app.get("/api/v1/content/youtube" , Authentication , async(req , res) => {
  const response = await contentmodel.find({
    //@ts-ignore
    userId : req.userId ,
    type : "youtube"
  })
  if (response){
    res.json({
      "contents" : response
    })
  }else{
    res.json({
      message : "Unable to fetch"
    })
  }
})

app.get("/api/v1/content/tweeter" , Authentication , async(req , res) => {
  const response = await contentmodel.find({
    //@ts-ignore
    userId : req.userId ,
    type : "tweeter"
  })
  if (response){
    res.json({
      "contents" : response
    })
  }else{
    res.json({
      message : "Unable to fetch"
    })
  }
})

app.get("/api/v1/content/linkedin" , Authentication , async(req , res) => {
  const response = await contentmodel.find({
    //@ts-ignore
    userId : req.userId ,
    type : "linkedin"
  })
  if (response){
    res.json({
      "contents" : response
    })
  }else{
    res.json({
      message : "Unable to fetch"
    })
  }
})

app.delete("/api/v1/delete" , Authentication , async(req , res) => {
  const contentId = req.body.contentId ;
  const response = await contentmodel.deleteOne({
    _id : contentId ,
    //@ts-ignore
    userId : req.userId
  })
  if (response.deletedCount){
    res.json({
      message : "Deleted Successfully"
    })
  }
  else{
    res.json({
      message : "something went wrong"
    })
  }
})

app.post("/api/v1/brain/share" , Authentication , async(req , res) => {
  const {share} = req.body ;
  const hash = hashlink(10) ;
  if (share){
    const findhash = await linkmodel.findOne({
      //@ts-ignore
      userId : req.userId
    })
    if (findhash){
      return res.json({
        hash : `${findhash.hash}`
      })
    }
    const response = await linkmodel.create({
      //@ts-ignore
      userId : req.userId ,
      hash : hash
    })
  }
  res.json({
    share : "msg link in copied" ,
    hash : `/api/v1/brain/${hash}`
  })
})

app.get("/api/v1/brain/:shareLink" , async(req , res) => {
  const shareLink = req.params.shareLink ;
  const response = await linkmodel.findOne({
    hash : shareLink
  }) ;

  if (!response){
    return res.status(401).json({
      message : "Sorry Incorrect input"
    })
  }
  const content = await contentmodel.find({
    userId : response.userId
  })
  const user = await Usermodel.findOne({
    _id : response.userId
  })
  if (!user){
    return res.json({
      message : "User Not Found"
    })
  }
  res.json({
    username : user.username ,
    content : content
  })
})

const MONGO_URL: string = process.env.MONGO_URL as string ;

async function main (PORT: number) {
  await mongoose.connect(MONGO_URL) ;
  app.listen(PORT , () => {
    console.log(`http://localhost:${PORT}`)
  })
} 
main(3001) ;