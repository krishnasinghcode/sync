import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db"
// routers
import userRoutes from "./routers/userRouter";
import todoRoutes from "./routers/todoRouter";
import habitRoutes from "./routers/habitRouter";
dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;
const allowedOrigins=["http://localhost:5173"];
app.use(
  cors({
    origin: function (
      origin: string | undefined,
      callback: (err: Error | null, allow?: boolean) => void
    ) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

if(!MONGO_URI){
    console.log("MongoDB uri not mentioned in .env");
    process.exit(1);
}

connectDB(MONGO_URI);

app.use("/api/user",userRoutes);
app.use("/api/todos",todoRoutes);
app.use("/api/habits",habitRoutes);

app.listen(PORT,()=>{
    console.log(`server running on port = ${PORT}`);
});