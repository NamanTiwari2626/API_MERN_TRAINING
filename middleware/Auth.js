import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../model/user.js';

export const isAuthenticate = async(req,res,next)=> {
    
    const token = req.header('Auth');
    
    if(!token){
        res.json({
            message: 'Not Authorized,Please login first' , 
            status: false,
        });
    }
    else{

        const decoded = jwt.verify(token,"$/@ABBJ");
        let userid = decoded.userId;
    
        let finduser = await User.findOne({ _id: userid });

        if(!finduser){
            res.json({
                message: "User not found",
                status: false,
            });
        }

        req.mdata = finduser;

        next();
    
    }
    
};