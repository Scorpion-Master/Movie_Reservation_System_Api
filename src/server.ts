import  express from 'express';
import cookieParser from 'cookie-parser';
import morgan from "morgan";
import dotenv from 'dotenv';
import authRoutes from "@/routes/auth.routes";
dotenv.config();

const server = express();

server.use(express.urlencoded({ extended: false }));
server.use(morgan("dev"));
server.use(express.json());
server.use(cookieParser());

//routes

server.use('/api/v1/auth', authRoutes);


const port = process.env.PORT || 5000;

server.listen(port, () => {
    console.log(`Listening on port ${port}`);
})