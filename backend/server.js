import http from 'http';
import { Server } from 'socket.io';
import express from "express";
import dotenv from "dotenv";
import morgan from 'morgan';
import cors from "cors";
import mongoose from 'mongoose';
import userRoutes from './routes/user.js';
import authRoutes from './routes/auth.js';

dotenv.config();



mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
// Socket.io setup



const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

// Socket.io event handlers
io.on('connection', (socket) => {
  // (websocket logic here)
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`server running at http://localhost:${PORT}`));

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => console.log(`server running at http://localhost:${PORT}`));


