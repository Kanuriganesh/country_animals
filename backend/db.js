import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbpath = path.join(__dirname, "database", "country_animals.db");

console.log("Attempting to open DB at:", dbpath);

const initilizingDBAndServer = async () => {
  try {
   // console.log("Opening database...");
    const db = await open({
      filename: dbpath,
      driver: sqlite3.Database
    });
    //console.log("Database opened successfully");
    return db;
  } catch (error) {
    console.error("DB Initialization Error:", error.message);
    throw error;
  }
};
export default initilizingDBAndServer;