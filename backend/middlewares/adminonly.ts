import { Request, Response, NextFunction } from "express";

// Extend Express Request interface to include 'role'
declare global {
  namespace Express {
    interface Request {
      role?: string;
    }
  }
}

const adminonly=(req:Request,res:Response,next: NextFunction)=>{
    try{
     if(req.role=='admin'){
        next();
     }
     else{
        res.status(401).json({message:'Unauthorized access'});
     }
    } catch (err) {
        res.status(500).json({message:'Server error'});
    }
}

export default adminonly;