const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// In-memory database
let movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 5, recommendation: "Yes" }
];

// GET all + filter
app.get("/movies", (req, res) => {
  const { rating } = req.query;

  if (rating) {
    return res.json(movies.filter(m => m.rating == rating));
  }

  res.json(movies);
});

// GET by ID
app.get("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  res.json(movie || { message: "Not found" });
});

// POST
app.post("/movies", (req, res) => {
  const newMovie = { id: Date.now(), ...req.body };
  movies.push(newMovie);
  res.json(newMovie);
});

// PATCH
app.patch("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);

  if (!movie) return res.status(404).send("Not found");

  Object.assign(movie, req.body);
  res.json(movie);
});

// DELETE
app.delete("/movies/:id", (req, res) => {
  movies = movies.filter(m => m.id != req.params.id);
  res.send("Deleted");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});