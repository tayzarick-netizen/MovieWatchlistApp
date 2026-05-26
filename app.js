const express = require("express");
const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    year: "2010",
    rating: "5",
    status: "Want to Watch"
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    year: "2008",
    rating: "5",
    status: "Watched"
  }
];

// HOME PAGE
app.get("/", (req, res) => {

  const search = req.query.search || "";
  const status = req.query.status || "";

  let filteredMovies = movies;

  // SEARCH
  if (search !== "") {
    filteredMovies = filteredMovies.filter(function(movie) {
      return movie.title.toLowerCase().includes(search.toLowerCase());
    });
  }

  // FILTER
  if (status !== "") {
    filteredMovies = filteredMovies.filter(function(movie) {
      return movie.status === status;
    });
  }

  res.render("index", {
    movies: filteredMovies,
    search: search,
    status: status
  });
});

// ADD PAGE
app.get("/add", (req, res) => {
  res.render("add");
});

// ADD MOVIE
app.post("/add", (req, res) => {

  const newMovie = {
    id: Date.now(),
    title: req.body.title,
    genre: req.body.genre,
    year: req.body.year,
    rating: req.body.rating,
    status: req.body.status
  };

  movies.push(newMovie);

  res.redirect("/");
});

// EDIT PAGE
app.get("/edit/:id", (req, res) => {

  const movie = movies.find(function(movie) {
    return movie.id == req.params.id;
  });

  res.render("edit", { movie: movie });
});

// UPDATE MOVIE
app.post("/edit/:id", (req, res) => {

  const movie = movies.find(function(movie) {
    return movie.id == req.params.id;
  });

  movie.title = req.body.title;
  movie.genre = req.body.genre;
  movie.year = req.body.year;
  movie.rating = req.body.rating;
  movie.status = req.body.status;

  res.redirect("/");
});

// DELETE MOVIE
app.post("/delete/:id", (req, res) => {

  movies = movies.filter(function(movie) {
    return movie.id != req.params.id;
  });

  res.redirect("/");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});