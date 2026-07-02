import cors from "cors";
import express from "express";
import subjectsRouter from "./routes/subjects.js"

const app = express();
const PORT = 5000;
app.use(express.json());

app.use('/api/subjects',subjectsRouter)

app.get("/", (_req, res) => {
  res.json({ message: "Hello from TypeScript Express server!" });
});


app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}/`);
});

// Enable CORS for all routes
if (!process.env.FRONTEND_URL) throw new Error('FRONTEND_URL is not defined');
app.use(cors({
  origin : process.env.FRONTEND_URL || 'http://localhost:3000',
  methods : ['GET','POST','PUT','DELETE'],
  credentials : true
}))
