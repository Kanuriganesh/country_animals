import express from "express";   
// ✅ Create a router instance
const router = express.Router();
// Get all countries
router.get("/", async (req, res) => {
  try {
    const countries = await req.db.all("SELECT * FROM countries");
    res.send(countries);
  } catch (error) {
    res.status(500).send({ msg: error.message });
  }
});

// Get animals of a specific country (many-to-many version)
router.get("/:id/animals", async (req, res) => {
  try {
    const { id } = req.params;
    const animals = await req.db.all(
      `SELECT a.* 
       FROM animals a
       JOIN country_animals ca ON a.id = ca.animal_id
       WHERE ca.country_id = ?`,
      [id]
    );
    res.send(animals);
  } catch (error) {
    res.status(500).send({ msg: error.message });
  }
});
// ✅ Export the router (not 'countries')
export default router;