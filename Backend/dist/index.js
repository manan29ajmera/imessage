import express from "express";
import "dotenv/config";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import fs from "fs";
import path from "path";

import {clerkMiddleware} from '@clerk/express'


const app = express();
const FRONTEND_URL = process.env.FRONTEND_URL;
const publicDir = path.join(process.cwd(), "public");
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));
app.use(clerkMiddleware({ apiKey: process.env.CLERK_PUBLISHABLE_KEY }));
if(fs.existsSync(publicDir)){
    app.use(express.static(publicDir));
    app.get("/{*any}", (req, res,next) => {
        res.sendFile(path.join(publicDir, "index.html"),(err)=>next(err));
    });
}

console.log("MONGO_URI:", process.env.MONGO_URI);
app.listen(PORT, () => {
    connectDB();
    console.log('Server is running on port PORT',PORT);
});