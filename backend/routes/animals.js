import express from "express"
const router = express.Router() 

router.get("/", async (req, res) => {
  try {
    const animals = await req.db.all("SELECT * FROM animals");
    res.send(animals);
  } catch (error) {
    res.status(500).send({ msg: error.message });
  }
});  
export default router;