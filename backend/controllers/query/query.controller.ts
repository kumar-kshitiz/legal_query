import { Request, Response } from "express";
import { Query } from "../../models/query.model";

// Express Request interface to include 'file' property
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

    if (!fullName || !email || !phone || !subject || !question || !location) {
      res.status(400).send("Incomplete Credentials");
      return;
    }

    const file = req.file;

    const metadata = file
      ? {
          filename: file.originalname,
          url: `${req.protocol}://${req.get("host")}/uploads/${file.filename}`,
          mimetype: file.mimetype,
          size: file.size,
          uploadedAt: new Date(),
        }
      : undefined;

    const query = new Query({
      fullName,
      email,
      phone,
      subject,
      question,
      location,
      document: metadata,
      issueCategory,
      urgencyLevel,
      status,
      tags,
    });

    await query.save();

    res.status(201).json({ message: "Query submitted", query });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
};

export { postQuery };
