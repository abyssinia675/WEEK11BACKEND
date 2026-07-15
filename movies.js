const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());

const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: parseInt(process.env.PGPORT || "5432", 10),
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD || "postgres",
  database: process.env.PGDATABASE || "backend-db",
});

app.get("/genres", async (req, res) => {
  try {
    const query = `
      SELECT
        g.id AS genre_id,
        g.name AS genre_name,
        COUNT(m.id)::int AS movie_count
      FROM genres g
      LEFT JOIN movies m ON m.genre = g.name
      GROUP BY g.id, g.name
      ORDER BY g.name ASC;
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching genres" });
  }
});

app.get("/directors", async (req, res) => {
  try {
    const query = `
      SELECT
        d.id AS director_id,
        d.name AS director_name,
        COUNT(m.id)::int AS movie_count
      FROM directors d
      LEFT JOIN movies m ON m.director = d.name
      GROUP BY d.id, d.name
      ORDER BY d.name ASC;
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching directors" });
  }
});

app.get("/movies/all", async (req, res) => {
  try {
    const query = `
      SELECT
        m.id AS movie_id,
        m.title,
        m.release_year,
        m.is_watched,
        m.created_at,
      
        d.name AS director_name,
       
        g.name AS genre_name
      FROM movies m
      LEFT JOIN directors d ON m.director = d.name
      LEFT JOIN genres g ON m.genre = g.name
      ORDER BY m.title ASC;
    `;

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error fetching movies" });
  }
});

app.get("/movies/search", async (req, res) => {
  try {
    const searchTerm = (req.query.title || "").trim();

    const query = `
      SELECT
        m.id AS movie_id,
        m.title,
        m.release_year,
        m.is_watched,
        
        d.name AS director_name,
        
        g.name AS genre_name
      FROM movies m
      LEFT JOIN directors d ON m.director = d.name
      LEFT JOIN genres g ON m.genre = g.name
      WHERE m.title ILIKE $1
      ORDER BY m.title ASC;
    `;

    const result = await pool.query(query, [`%${searchTerm}%`]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Error searching movies" });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`movies server is running on port ${PORT}`);
});
