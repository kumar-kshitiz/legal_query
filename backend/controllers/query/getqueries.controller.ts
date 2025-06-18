import { Request, Response } from "express";
import { Query } from "../../models/query.model";

const getQueries = async(req:Request,res:Response) : Promise<void> => {
    try{
        const queries = await Query.find().sort({createdAt:-1});
        const totalQueries = await Query.countDocuments();
        res.status(200).json({queries,totalQueries});
    }catch(e){
        res.status(500).json({message:'Server error',error:e});
    }
};

export {getQueries};