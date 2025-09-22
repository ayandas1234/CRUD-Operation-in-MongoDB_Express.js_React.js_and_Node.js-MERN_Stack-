import express from "express"
import mongoose from "mongoose"
import bodyParser from "body-parser"
import cors from "cors"
import dotenv from "dotenv"
import './Models/db.js';
import userRoutes from './Routes/userRoutes.js'

const app = express();
app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const port = process.env.PORT || 8000;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api', userRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port : http://localhost:${port}`)
})