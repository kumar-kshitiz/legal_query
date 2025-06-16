import { Request, Response } from "express";
import { Query } from "../../models/query.model";

// Extend Express Request interface to include 'file' property
declare global {
  namespace Express {
    interface Request {
      file?: Express.Multer.File;
    }
  }
}

const postQuery = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      fullName,
      email,
      phone,
      subject,
      question,
      location,
      issueCategory,
      urgencyLevel,
      status,
      tags,
    } = req.body;

    const file = req.file;

    const documentMetadata = file
      ? {
          filename: file.originalname,
          url: `${req.protocol}://${req.get("host")}/uploads/${file.filename}`,
          mimetype: file.mimetype,
          size: file.size,
          uploadedAt: new Date(),
        }
      : undefined;

    const queryData = {
      fullName,
      email,
      phone,
      subject,
      question,
      location,
      issueCategory,
      urgencyLevel,
      status,
      tags,
      document: documentMetadata,
    };

    const query = new Query(queryData);
    await query.save();

    res.status(201).json({
      message: "Query submitted",
      query,
    });
  } catch (error) {
    console.error("Error while saving query:", error);
    res.status(500).send("Server error");
  }
};

export { postQuery };
