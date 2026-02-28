// import express from "express";
// import { NextFunction,Request,Response } from "express";
// import jwt from "jsonwebtoken";
// const JWT_PASSWORD ="24335";




// export const userMiddleware = (req:Request,res:Response,next:NextFunction)=>{
//     const header=req.headers["authorization"];
//     const decoded=jwt.verify(header as string,JWT_PASSWORD);

//     if(decoded){

//         //@ts-ignore
//         req.userId=decoded.id;
//         next();
//     }else{
//         res.status(403).json({
//             message:"you are not logged in"
//         })
//     }
// }



// ...existing code...
import express from "express";
import { NextFunction,Request,Response } from "express";
import jwt from "jsonwebtoken";
const JWT_PASSWORD ="24335";
// ...existing code...

export const userMiddleware = (req:Request,res:Response,next:NextFunction)=>{
    const header = req.headers["authorization"];

    if (!header) {
        return res.status(401).json({ message: "Missing authorization header" });
    }

    // support both "Bearer <token>" and raw token
    const token = (typeof header === "string" && header.startsWith("Bearer "))
        ? header.slice(7)
        : String(header);

    try {
        const decoded = jwt.verify(token, JWT_PASSWORD) as { id: string } | null;

        if (!decoded || typeof decoded !== "object" || !("id" in decoded)) {
            return res.status(403).json({ message: "Invalid token" });
        }

        // @ts-ignore
        req.userId = (decoded as any).id;
        next();
    } catch (err) {
        console.error("Auth error:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
}
// ...existing code...