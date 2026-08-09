"use server";

import { collections, dbConnect } from "@/app/lib/dbConnect";
import bcrypt from "bcryptjs";

export const postUser = async(payload) => {
    const { email, password,name } = payload;
    // check payload 
    if(!email || !password){
        return { error: "Email and password are required" };
    }
    // check user
    const isExist = await dbConnect(collections.USERS).findOne({ email });
    if(isExist){
        return { error: "User already exists" };
    }
    // create user
    const newUser = {
        provider: "credentials",
        email,
        password: await bcrypt.hash(password, 14),
        name,
        role: "user",
    }

    // insert user into db
    const result = await dbConnect(collections.USERS).insertOne(newUser);

    if(!result.acknowledged){
        return { error: "Failed to create user" };
    }

    return { message: "User created successfully" };
}

export const loginUser = async(payload)=>{
    const { email, password,name } = payload;
    if(!email || !password){
        return { error: "Email and password are required" };
    }
    const user = await dbConnect(collections.USERS).findOne({ email });
    if(!user){
        return { error: "User not found" };
    }
    const isMatched = await bcrypt.compare(password, user.password);
    if(isMatched){
        return user;
    }else{
        return null;
    }
}