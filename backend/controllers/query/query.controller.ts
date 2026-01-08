import { Request, Response } from "express";
import Query from "../../models/query.model";

// GET /api/query
export const getQueries = async (req: Request, res: Response) => {
  try {
    const queries = await Query.find().sort({ createdAt: -1 });
    res.json(queries);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch queries" });
  }
};

// GET /api/query/:id
export const getQuery = async (req: Request, res: Response) => {
  try {
    const query = await Query.findById(req.params.id);
    if (!query)  res.status(404).json({ message: "Query not found" });
    res.json(query);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch query" });
  }
};

// POST /api/query
export const createQuery = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const query = req.body;
    // console.log(query);
    // console.log(userId);
    const newQuery = await Query.create({
      userId,
      ...req.body,
    });
    res.status(201).json(newQuery);
  } catch (err) {
    res.status(400).json({ message: "Failed to create query" });
  }
};

// PUT /api/query/:id
export const updateQuery = async (req: Request, res: Response) => {
  try {
    const updated = await Query.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated)  res.status(404).json({ message: "Query not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Failed to update query" });
  }
};

// POST /api/query/:id/answer
export const answerQuery = async (req: Request, res: Response) => {
  try {
    const query = await Query.findById(req.params.id);
    if (!query)  res.status(404).json({ message: "Query not found" });
    query.answer = req.body.answer;
    query.status = "answered";
    await query.save();
    res.json(query);
  } catch (err) {
    res.status(400).json({ message: "Failed to send answer" });
  }
};

// DELETE /api/query/:id
export const deleteQuery = async (req: Request, res: Response) => {
  try {
    const deleted = await Query.findByIdAndDelete(req.params.id);
    if (!deleted)  res.status(404).json({ message: "Query not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete query" });
  }
};