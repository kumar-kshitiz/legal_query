import http from 'http'
import express, { Application } from "express";
import cors from "cors";
import authRoutes from "../routes/auth.route";
import queryRoutes from "../routes/query.route";
import articleRoutes from "../routes/article.route";
import faqRoutes from "../routes/faq.route";
import mediaRoutes from "../routes/media.route";
import pageRoutes from "../routes/page.route";
import aboutRoutes from "../routes/about.route";
import adminRoutes from "../routes/user.route";
import analyticsRoutes from "../routes/analytics.routes";
import homeContentRoutes from "../routes/home.route";
import assistanceControllerRoutes from "../routes/assistance.route";
import contactUsRoutes from "../routes/contact.route";
import mongodb from "../Database/Db";
import { setupChatSocket } from "../Config/socketserver"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { verifyToken } from '../middlewares/verifytoken';
dotenv.config();


// mongoose.connect('mongodb://127.0.0.1:27017/legalize')
//   .then(() => console.log('Database connected!'))
//   .catch((err) => console.log('MongoDB Error: ', err));

// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log("Connected to MongoDB Atlas"))
//   .catch(err => console.error("Error connecting to MongoDB Atlas:", err));

(async () => {
  await mongodb();
})();

const app: Application = express();

app.use(
  cors({
    origin: ["http://localhost:8080", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Working" });
});

app.use("/auth", authRoutes);
app.use("/queries", verifyToken, adminRoutes);
app.use("/api/queries", verifyToken,  queryRoutes);
app.use("/api/articles", verifyToken,  articleRoutes);
app.use("/api/faqs", verifyToken, faqRoutes);
app.use("/api/media", verifyToken,  mediaRoutes);
app.use("/api/pages", verifyToken,  pageRoutes);
app.use("/api/abouts", verifyToken,  aboutRoutes);
app.use("/api/analytics", verifyToken,  analyticsRoutes);
app.use("/api/home", verifyToken,  homeContentRoutes);
app.use("/api/assistance", verifyToken, assistanceControllerRoutes);
app.use("/api/contactus",verifyToken, contactUsRoutes);
app.use("/api/user",verifyToken, adminRoutes);

const httpServer = http.createServer(app);
const server = setupChatSocket(httpServer);

httpServer.listen(Number(process.env.PORT),()=>{
  console.log(`Server is listening at ${process.env.PORT}`);
})

export { app, server };
