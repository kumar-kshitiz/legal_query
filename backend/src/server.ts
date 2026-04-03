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
import socialLinksRoutes from "../routes/links.route";
import searchIndex  from '../routes/searchindex.route';

import mongodb from "../Database/Db";
import { setupChatSocket } from "../Config/socketserver"
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { authenticate } from '../middlewares/auth.middleware';
import { requireAdmin } from '../middlewares/requireAdmin';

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
app.use(express.json());

const allowedSites = [
  process.env.USER_FRONTEND_URL,
  process.env.ADMIN_FRONTEND_URL,
  // process.env.NODE_ENV === 'development'
  //   ? process.env.LOCALHOST_FRONTEND_URL
  //   : null,
].filter(Boolean);

console.log("cors allowed sites - ", allowedSites);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);

    console.log("incoming origin - ", origin)

    const isAllowed = allowedSites.some(site => {
      try {
        const requestHost = new URL(origin).hostname;
        const allowedHost = new URL(site).hostname;

        return (
          requestHost === allowedHost ||
          requestHost.endsWith(`.${allowedHost}`)
        );
      } catch {
        return false;
      }
    });

    if (isAllowed) {
      return callback(null, true);
    }

    console.log("Blocked by CORS:", origin);
    return callback(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Access-Control-Allow-Origin'],     
  credentials: true                                     
}));
app.options('/*any', cors());


app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
console.log("frontend url - ", process.env.USER_FRONTEND_URL);

app.get("/", (req, res) => {
  res.json({ message: "working" });
});

app.use("/api/queries",authenticate,queryRoutes);
app.use("/api/faqs",authenticate, faqRoutes);
app.use("/api/analytics",authenticate,requireAdmin,analyticsRoutes);
app.use("/api/user",authenticate,requireAdmin,adminRoutes);


app.use("/api/auth",authRoutes);
app.use("/api/articles",articleRoutes);
app.use("/api/media",mediaRoutes);
app.use("/api/pages",pageRoutes);
app.use("/api/abouts",aboutRoutes);
app.use("/api/home",homeContentRoutes);
app.use("/api/assistance",assistanceControllerRoutes);
app.use("/api/contactus", contactUsRoutes);
app.use("/api/links",socialLinksRoutes);
app.use("/api/search",searchIndex);

const httpServer = http.createServer(app);
const server = setupChatSocket(httpServer);

httpServer.listen(Number(process.env.PORT),()=>{
  console.log(`Server is listening at ${process.env.PORT}`);
})

export { app, server };
