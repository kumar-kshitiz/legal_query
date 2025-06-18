import express, { Application } from 'express';
import mongoose from 'mongoose';
import cors from "cors";
import path from 'path';
import authRoutes from '../routes/auth.route';
import queryRoutes from '../routes/query.route'
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect('mongodb://127.0.0.1:27017/legalize')
  .then(() => console.log('Database connected!'))
  .catch((err) => console.log('MongoDB Error: ', err));

const app: Application = express();

app.use(cors({
  origin: ["http://localhost:8080"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
    res.json({message:'Working'});
});

app.use('/auth',authRoutes);
app.use('/api',queryRoutes);

app.listen(3000,()=>{
    console.log("Server is running on 3000");
});