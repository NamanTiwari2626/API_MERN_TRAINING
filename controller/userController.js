import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './../model/user.js';
import jwt from 'jsonwebtoken';

export const signup = async(req,res)=> {

    const { name,email,password } = req.body;

    let checkUser = await User.findOne({ email });

    if(!checkUser){
        let hashPassword = await bcrypt.hash(password,10);
        let user = await User.create({ name,email,password:hashPassword, });
        res.json({
            message: "User Registration Successfully",
            status: true,
        });
    }
    else {
        res.json({
            message: "User already exists",
            status: false,
        });
    }
    
};

export const login = async(req,res)=> {
    const { email,password } = req.body;

    let checkuser = await User.findOne({ email });

    if(!checkuser){
        res.json({
            message: "User not found",
            status: false,
        });
    }
    else{
        let validuser = await bcrypt.compare(password,checkuser.password);
        if(validuser){
            let token = await jwt.sign({ userId:checkuser._id}, process.env.SECRET_KEY
                , { expiresIn });
            res.json({
                message: "Login Successfully",
                status: true,
                token,
            });
        }
        else{
            res.json({
                message: "Password is wrong",
                status: false,
            });
        }
    }
};