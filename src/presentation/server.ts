import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { errorHandler } from "../shared/presentation/http/middlewares/error-handler.js";
import { connectDatabase } from "../shared/infrastructure/database/client.js";
import { connectionRedis } from "../shared/infrastructure/redis/redis-client.js";
import usersRoutes from "../modules/users/presentation/http/users.routes.js";
const app = express();
const port=process.env.PORT

const bootstrap=async()=>{
    
// Security
app.use(helmet());

// CORS
app.use(
  cors({
    origin:process.env.CLIENT_URL,
    credentials: true,
  })
);

// Request parsers
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
 await connectDatabase();
await connectionRedis();

// Health check
// Future module routes will be registered here
app.use("/api/users", usersRoutes);
// app.use("/api/books", catalogRoutes);
// app.use("/api/loans", borrowingRoutes);

// 404 handler


// Global error handler (must be last)
app.use("{/*demo}",(req,res,next)=>{
    res.status(400).json({message:`the method with ${req.method} and url ${req.originalUrl} is not found`})

})
app.use(errorHandler);

app.listen(port,()=>{
    console.log(`app is running on port ${port}..😊`)
})


}
export default bootstrap;