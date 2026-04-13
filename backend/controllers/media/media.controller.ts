import Media from "../../models/media.model";
import { Request, Response } from "express";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const getMedia = async (req: Request, res: Response) => {
  try {
    const { search } = req.query;
    let filter: any = {};
    if (search) filter.filename = { $regex: escapeRegex(search as string), $options: "i" };
    const media = await Media.find(filter);
    res.json(media);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch media" });
  }
};

export const getMediaById = async (req: Request, res: Response) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return res.status(404).json({ message: "Not found" });
    res.json(media);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch media" });
  }
};

export const createMedia = async (req: Request, res: Response) => {
  try {
    const media = new Media(req.body);
    await media.save();
    res.status(201).json(media);
  } catch (err) {
    res.status(400).json({ message: "Failed to create media" });
  }
};

export const deleteMedia = async (req: Request, res: Response) => {
  try {
    await Media.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete media" });
  }
};
