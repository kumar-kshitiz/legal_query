import About from "../../models/about.model";
import { Request, Response } from "express";

export const getAbouts = async (req: Request, res: Response) => {
  const { search } = req.query;
  let filter: any = {};
  if (search) filter.title = { $regex: search, $options: "i" };
  const abouts = await About.find(filter);
  res.json(abouts);
};

export const getAboutById = async (req: Request, res: Response) => {
  const about = await About.findById(req.params.id);
  if (!about)  res.status(404).json({ message: "Not found" });
  res.json(about);
};

export const createAbout = async (req: Request, res: Response) => {
  const about = new About(req.body);
  await about.save();
  res.status(201).json(about);
};

export const updateAbout = async (req: Request, res: Response) => {
  const about = await About.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!about)  res.status(404).json({ message: "Not found" });
  res.json(about);
};

export const deleteAbout = async (req: Request, res: Response) => {
  await About.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};