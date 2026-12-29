import dotenv from "dotenv";
dotenv.config();
import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import proxy from "express-http-proxy";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

const PORT = process.env.PORT;

app.get("/", (req, res) => {
  res.json("Hello Check!");
});

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL as string));

app.listen(PORT, () => {
  console.log(`Gateway server running on ${PORT}`);
});
