import { NextFunction , Request , Response } from "express";
import { Usermodel } from "./db";
import jwt from "jsonwebtoken" ;
import { ObjectId, Schema } from "mongoose";
import { Type } from "typescript";
import "dotenv/config" ;

const JWT_SECRET:string = process.env.JWT_SECRET as string

export const Authentication = async (req: Request , res : Response , next : NextFunction) => {
  const token = req.headers.authorization ;
  if (!token){
    return res.status(401).json({
      message : "Authentication fails"
    })
  }
  const username = jwt.verify(token , JWT_SECRET) ;
  const response = await Usermodel.findOne({
    username : username
  })
  if (response){
    //@ts-ignore
    req.userId = response._id;
    next() 
  }
  else{
    return res.status(404).json({
      message : "Authentication fails"
    }) ;
  }
}