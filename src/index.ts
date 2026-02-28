import express from "express";
import { Pool } from "pg";
import { pool } from "./db";
import authRouter from "../routes/auth.routes";
const app = express();
app.use(express.json());
app.get("/", async (req , res) => {
  const data = await pool.query("SELECT * FROM public.students ORDER BY id ASC ");
    console.log(data);
  res.send("Hello minimal TS Express");
});

app.use('/auth', authRouter);
app.listen(3000, async () => {
   try {
    const client = await pool.connect();
    console.log('database connected');
  } catch (err) {
    console.error(err);
  }
  console.log("Server running on http://localhost:3000");
});