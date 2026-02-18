import express from 'express';
import { Contact } from './../model/contact.js';

export const  save = async(req,res) => {
    try {
        const { name,email,mobile,bloodgroup } = req.body;

        if( name == "" || email == "" || mobile == "" || bloodgroup == "")
            res.json({message:"All Field Required", status: false});
        else{
            let checkData = await Contact.findOne({ email });
            if(!checkData){
                let contact = await Contact.create({
                    name,
                    email,
                    mobile,
                    bloodgroup,
                });
            res.json({
                message: "Contact Save Successfully",
                status: true,
            });
        }  else{
            res.json({ message:"Contact Already Exists", status:false});
           }
        }
    } catch (error) {
        res.json({ message: "Database error occurred", status: false, error: error.message });
    }
};


//API getAllContact

export const getContacts = async(req,res)=>{
    try {
        let contacts = await Contact.find();

        if(!contacts){
            res.json({ message:"Not Contact Available", status: false });
        }
        else{
            res.json({message:"All Contact Fetch" , contacts, status:true});
        }
    } catch (error) {
        res.json({ message: "Database error occurred", status: false, error: error.message });
    }
}


//API ContactByID

export const getContactByID = async(req,res)=>{
    let id = req.params.id;
    let contacts = await Contact.findById(id);

    if(!contacts){
        res.json({
            message: "No Data Found",
            status: false,
        });
    }
    else{
        res.json({
            message: "Data Fetched Successfully",
            contact: contacts,
            status: true,
        });
    }
};

// API - update/id

export const updateContactById = async(req,res) => {
    try {
        let id = req.params.id;
        
        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.json({ message: "Invalid contact ID format", status: false });
        }

        let { name,email,mobile,bloodgroup }= req.body;

        let updateContact = await Contact.findByIdAndUpdate(id, {
            name: name,
            email: email,
            mobile: mobile,
            bloodgroup: bloodgroup
        }, { new: true });

        if(updateContact) {
            res.json({
                message: "Update contact successfully",
                contact: updateContact,
                status: true,
            });
        }
        else{
            res.json({
                message: "Update contact failed",
                status: false,
            })
        }
    } catch (error) {
        res.json({ message: "Database error occurred", status: false, error: error.message });
    }
};


//API deleteContactByID
export const deleteContactById = async(req,res) => {
    try {
        let id = req.params.id;
        

        let deleteContact = await Contact.findByIdAndDelete(id
        );

        if(deleteContact) {
            res.json({
                message: "Delete contact successfully",
                contact: deleteContact,
                status: true,
            });
        }
        else{
            res.json({
                message: "Contact cannot Delete",
                status: false,
            })
        }
    } catch (error) {
        res.json({ message: "Database error occurred", status: false, error: error.message });
    }
};