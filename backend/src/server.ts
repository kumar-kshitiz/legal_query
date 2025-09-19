
import express, { Application } from 'express';
import mongoose from 'mongoose';
import cors from "cors";
import path from 'path';
import authRoutes from '../routes/auth.route';
import articleRoutes from '../routes/article.route';
import faqRoutes from '../routes/faq.route';
import mediaRoutes from '../routes/media.route';
import pageRoutes from '../routes/page.route';
import aboutRoutes from "../routes/about.route";
import adminRoutes from '../routes/user.route';
import queryRouter from "../routes/query.route";

// import adminRoutes from ""
import dotenv from 'dotenv';
dotenv.config();

import http from 'http'
import {setupChatSocket} from '../ws/socketsetup'
import app from './app'

const server=http.createServer(app);

setupChatSocket(server);

server.listen(3000,()=>{
    console.log("Server is running on 3000");
});

app.use('/auth',authRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/pages', pageRoutes);
app.use("/api/abouts", aboutRoutes);
app.use("/api/user", adminRoutes);
app.use("/api/queries", queryRouter);


app.listen(3000,()=>{
    console.log("Server is running on 3000");
});

