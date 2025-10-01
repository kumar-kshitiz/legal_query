import { Request, Response, NextFunction } from "express";


declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: 'admin' | 'user';
        email:string;
      };
    }
  }
}


const adminonly=(req:Request,res:Response,next: NextFunction)=>{
    try{
     if(req.user.role=='admin'){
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