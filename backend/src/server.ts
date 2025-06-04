import express, { Application } from 'express';
import mongoose from 'mongoose';

mongoose.connect('mongodb://127.0.0.1:27017/legalize')
  .then(() => console.log('Database connected!'))
  .catch((err) => console.log('MongoDB Error: ', err));

const app: Application = express();

app.get('/',(req,res)=>{
    res.json({message:'Working'});
});

app.listen(3000,()=>{
    console.log("Server is running on 3001");
});