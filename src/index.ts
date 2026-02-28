import express from"express";
import mongoose from"mongoose";
import jwt from"jsonwebtoken";
import {UserModel,ContentModel,LinkModel} from"./db"
import {userMiddleware} from "./middleware"
import {random} from"./utils";
import cors from "cors"


const JWT_PASSWORD ="24335";

const app=express();
app.use(express.json());
app.use(cors());



app.post("/api/v1/signup",async (req,res)=>{
    const username=req.body.username;
    const password=req.body.password;

    try{

    
    await UserModel.create({
        username:username,
        password:password,
    })

    res.json({
        message:"singned up"
    })
}catch(e){
    res.status(411).json({
        message:"user already exist"
    })
}

})

app.post("/api/v1/signin",async (req,res)=>{
    const username=req.body.username;
    const password=req.body.password;

    const existingUser= await UserModel.findOne({
        username,
        password
    })
    if(existingUser){
        const token=jwt.sign({
         id:existingUser._id
        },JWT_PASSWORD)

        res.json({
            token
        })
    }else{
        res.status(403).json({
            message:"incorrect credentials"
        })
    }
    
})




app.post("/api/v1/content",userMiddleware,async(req,res)=>{

    const link=req.body.link;
    const type=req.body.type;
    const title=req.body.title;

    await ContentModel.create({
        link,
        type,
        title,
        tags:[],
        // @ts-ignore
        userId:req.userId
    })
    res.json({
        message:"content created"
    })
})




app.get("/api/v1/content",userMiddleware,async (req,res)=>{
    //@ts-ignore
    const userId=req.userId;
    
    const content= await ContentModel.find({
        userId,

    }).populate("userId","username") //this populate is used to show name and else with id

    res.json({
        content
    })
})



app.delete("/api/v1/content",userMiddleware,async (req,res)=>{

    const contentId=req.body.contentId

   await ContentModel.deleteMany({
        _id:contentId,
    })
    res.json({
        message:"Deleted"
    })
    
})

app.post("/api/v1/brain/share",userMiddleware,async (req,res)=>{
    
    const share=req.body.share;
    if(share){

        const existingLink=await LinkModel.findOne({
             //@ts-ignore
            userId:req.userId
        });

        if(existingLink){
            res.json({
        message:existingLink.hash
    })
    return;
        }

        const hash=random(10)
        await LinkModel.create({
            //@ts-ignore
             userId:req.userId,
            hash
        })

         res.json({
        message:hash
    })
    }else{
       await LinkModel.deleteOne({
            //@ts-ignore
            userId:req.userId
        })

         res.json({
        message:"Removed Shared Link"
    })
    }
   

})


app.get("/api/v1/brain/:shareLink",async (req,res)=>{ //this is the api where when i share the person using url link can see my brain app

    const hash=req.params.shareLink //this is how links are shared

    const link=await LinkModel.findOne({
        hash
    })

    if(!link){
        res.status(411).json({
            message:"incorrect inputs"
        })
         return;
    }
   
    const content=await ContentModel.find({
        userId:link.userId
    })

    const user=await UserModel.findOne({
        _id:link.userId
    })

    if(!user){
        res.status(411).json({
            message:"incorrect"
        })
         return;
    }

    res.json({
       username:user.username, 
        content:content

    })

})

app.listen(3000);