import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import { DbConnect } from "../config/index.js";
import { routes } from "../routers/routes.js";
import cookieParser from "cookie-parser"
const PORT = process.env.PORT || 8001;


const app=express();


app.use(cors({
  origin: 'http://localhost:5174', 
  credentials: true
}));


app.use(express.json())
app.use(express.urlencoded());
app.use(cookieParser());

app.use('/',routes);



DbConnect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ DB1 Connected");
  })
  .catch(() => {
    console.log("❌ DB1 not Connected");
  });



app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
