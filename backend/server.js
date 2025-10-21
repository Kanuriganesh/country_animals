import express from "express"   
import initilizingDBAndServer from "./db.js"  
import countriesRouter from "./routes/countries.js";
import animalsRouter from "./routes/animals.js";
import cors from "cors" 
import { fileURLToPath } from "url";  
import path from "path";   
import process from "process";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(cors());
app.use(express.json());  
let db=null;  
const startServer = async () => {
  try {
    db = await initilizingDBAndServer();  
    // Attach DB to every request
    app.use((req, res, next) => {
      req.db = db;
      next();
    });
    // Routes
    app.use("/countries", countriesRouter);
    app.use("/animals", animalsRouter); 
    app.listen(4000, () => {
      console.log("Server running at http://localhost:4000");
    });
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  } 
};
startServer();   