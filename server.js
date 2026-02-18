import express from 'express';
import bodyParser from 'body-parser';
import dns from 'dns';
import mongoose from 'mongoose';
import { contactRoutes } from './routes/contactRoutes.js';
import { userRoutes } from './routes/userRoutes.js';
import dotenv from 'dotenv';
dotenv.config({ path: '.env'});

//neccessary
const app = express();
dns.setServers(["8.8.8.8", "8.8.4.4"]);

//bodyparser
app.use(bodyParser.json());


//API ENDPOINT
app.use('/api/contact/', contactRoutes);
app.use("/api/user", userRoutes);


//db
mongoose
    .connect(
        process.env.MONGO_URL,
        { dbname: "ContactAPI" },
    )
    .then(() => {
        console.log("MongoDB is connected successfully");
    })
    .catch((err) => {
        console.log(err);
    });


//running
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT} port`);
});