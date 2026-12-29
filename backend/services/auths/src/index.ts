import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.json("Hello Check!");
});

app.listen(PORT, () => {
  console.log(`Auth-Service server running on ${PORT}`);
});
