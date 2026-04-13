import Page from "../../models/page.model";
import { Request, Response } from "express";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const getPages = async (req: Request, res: Response) => {
  try {
    const { search } = req.query;
    let filter: any = {};
    if (search) filter.title = { $regex: escapeRegex(search as string), $options: "i" };
    const pages = await Page.find(filter);
    res.json(pages);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch pages" });
  }
};

export const getPageById = async (req: Request, res: Response) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ message: "Not found" });
    res.json(page);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch page" });
  }
};

export const createPage = async (req: Request, res: Response) => {
  try {
    const page = new Page(req.body);
    await page.save();
    res.status(201).json(page);
  } catch (err) {
    res.status(400).json({ message: "Failed to create page" });
  }
};

export const updatePage = async (req: Request, res: Response) => {
  try {
    const page = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!page) return res.status(404).json({ message: "Not found" });
    res.json(page);
  } catch (err) {
    res.status(400).json({ message: "Failed to update page" });
  }
};

export const deletePage = async (req: Request, res: Response) => {
  try {
    await Page.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete page" });
  }
};
