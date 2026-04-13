import { Request, Response } from "express";
import Query from "../../models/query.model";
import { User } from "../../models/user.model";
import { ChatModel } from "../../models/chat.model";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildQueryFilter(query: any) {
  const { status, issueCategory, state, city, search } = query;
  let filter: any = {};

  if (status && status !== "all") filter.status = status;
  if (issueCategory && issueCategory !== "all") filter.issueCategory = issueCategory;
  if (state) filter.state = { $regex: escapeRegex(state as string), $options: "i" };
  if (city) filter.city = { $regex: escapeRegex(city as string), $options: "i" };
  if (search) {
    const safeSearch = escapeRegex(search as string);
    filter.$or = [
      { fullName: { $regex: safeSearch, $options: "i" } },
      { subject: { $regex: safeSearch, $options: "i" } },
    ];
  }

  return filter;
}

// GET /api/queries
export const getQueries = async (req: Request, res: Response) => {
  try {
    const filter = buildQueryFilter(req.query);
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 15));
    const skip = (page - 1) * limit;

    const [queries, total] = await Promise.all([
      Query.find(filter)
        .populate("userId", "fullName email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Query.countDocuments(filter),
    ]);

    res.json({
      queries,
      total,
      page,
      hasMore: page * limit < total,
    });
  } catch (err) {
    console.error("getQueries error:", err);
    res.status(500).json({ message: "Failed to fetch queries" });
  }
};

// GET /api/queries/export
export const exportQueries = async (req: Request, res: Response) => {
  try {
    const filter = buildQueryFilter(req.query);
    const queries = await Query.find(filter)
      .populate("userId", "fullName email")
      .sort({ createdAt: -1 })
      .lean();

    res.json(queries);
  } catch (err) {
    console.error("exportQueries error:", err);
    res.status(500).json({ message: "Failed to export queries" });
  }
};


// GET /api/query/:id
export const getQuery = async (req: Request, res: Response) => {
  try {
    const query = await Query.findById(req.params.id);
    if (!query) return res.status(404).json({ message: "Query not found" });
    res.json(query);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch query" });
  }
};

export const getMyQueries = async (req: Request, res: Response) => {
  try {
    // user id injected by auth middleware
    // console.log("aer");
    const userId = (req as any).user?.userId;
    // console.log(userId);
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const queries = await Query.find({ userId })
      .sort({ createdAt: -1 });

    res.status(200).json(queries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch user queries" });
  }
};

// POST /api/query
export const createQuery = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    // console.log(userId);
    const { question, ...rest } = req.body;

    const admin = await User.findOne({ role: "Admin" }).select("_id");
    if (!admin) {
      return res.status(500).json({ message: "No admin available" });
    }
    
    const newQuery = await Query.create({
      userId,
      question,
      ...rest,
    });
    
    await User.findByIdAndUpdate(
      userId,
      { $inc: { queriesCount: 1 } },
      { new: true }
    );
    
    // return res.status(201).json("newQuery");
    const chat=await ChatModel.create({
      queryId: newQuery._id,

      senderId: userId,
      senderRole: "Client",

      receiverId: admin._id,
      receiverRole: "Admin",

      message: question,
      status: "sent",
    });
    // console.log(chat);
    // console.log(newQuery);
    return res.status(201).json(newQuery);
  } catch (err) {
    console.error("createQuery error:", err);
    return res.status(400).json({ message: "Failed to create query" });
  }
};

// PUT /api/query/:id
export const updateQuery = async (req: Request, res: Response) => {
  try {
    const updated = await Query.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Query not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Failed to update query" });
  }
};

// POST /api/query/:id/answer
export const answerQuery = async (req: Request, res: Response) => {
  try {
    const query = await Query.findById(req.params.id);
    if (!query) return res.status(404).json({ message: "Query not found" });

    if (query.status === "closed") {
      return res.status(403).json({
        message: "Query is closed. Cannot send reply.",
      });
    }

    // query.messages.push({
    //   senderType: "admin",
    //   senderId: req.user.id, // admin user id from auth middleware
    //   message: message.trim(),
    //   createdAt: new Date(),
    // });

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
    if (!deleted) return res.status(404).json({ message: "Query not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete query" });
  }
};