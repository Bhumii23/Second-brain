"use strict";
// import express from "express";
// import { NextFunction,Request,Response } from "express";
// import jwt from "jsonwebtoken";
// const JWT_PASSWORD ="24335";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_PASSWORD = "24335";
// ...existing code...
const userMiddleware = (req, res, next) => {
    const header = req.headers["authorization"];
    if (!header) {
        return res.status(401).json({ message: "Missing authorization header" });
    }
    // support both "Bearer <token>" and raw token
    const token = (typeof header === "string" && header.startsWith("Bearer "))
        ? header.slice(7)
        : String(header);
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_PASSWORD);
        if (!decoded || typeof decoded !== "object" || !("id" in decoded)) {
            return res.status(403).json({ message: "Invalid token" });
        }
        // @ts-ignore
        req.userId = decoded.id;
        next();
    }
    catch (err) {
        console.error("Auth error:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};
exports.userMiddleware = userMiddleware;
// ...existing code...
//# sourceMappingURL=middleware.js.map