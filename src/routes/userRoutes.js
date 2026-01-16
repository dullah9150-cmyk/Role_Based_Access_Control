import express from "express";
import {verifyToken}from "../middleware/authmiddleware.js";
import {authorizerole} from "../middleware/rolemiddleware.js";
  

const router = express.Router();


//only manager can access this route ;
 
router.get("/manager",verifyToken,authorizerole("manager"),(req,res)=>{
    res.json({message:"Welcome Manager"});
})


//both manager and admin can acces the routes 
 
router.get("/admin",verifyToken,authorizerole("manager","admin"),(req,res)=>{
    res.json({message:"Welcome Admin"});
});


///All can access the routes
 
router.get("/user",verifyToken,authorizerole("manager","admin","employee"),(req,res)=>{
    res.json({message:"Welcome User"});
});
export default router;