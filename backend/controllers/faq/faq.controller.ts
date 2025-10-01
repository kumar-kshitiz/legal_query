import FAQ from "../../models/faq.model";
import { Request, Response } from "express";

export const getFAQs = async (req: Request, res: Response) => {
  const { status, search } = req.query;
  let filter: any = {};
  if (status && status !== "all") filter.status = status;
  if (search) filter.question = { $regex: search, $options: "i" };
  const faqs = await FAQ.find(filter);
  res.json(faqs);
};

export const getFAQById = async (req: Request, res: Response) => {
  const faq = await FAQ.findById(req.params.id);
  if (!faq)  res.status(404).json({ message: "Not found" });
  res.json(faq);
};

export const createFAQ = async (req: Request, res: Response) => {
  const faq = new FAQ(req.body);
  await faq.save();
  res.status(201).json(faq);
};

export const updateFAQ = async (req: Request, res: Response) => {
  const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!faq)  res.status(404).json({ message: "Not found" });
  res.json(faq);
};

export const deleteFAQ = async (req: Request, res: Response) => {
  await FAQ.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};