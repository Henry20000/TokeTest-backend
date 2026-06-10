const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(cors());
app.use(express.json());

// ─── IN-MEMORY DATA ──────────────────────────────────────────────────────────

const movies = [
  {
    id: "1",
    title: "Inception",
    genre: ["Sci-Fi", "Thriller"],
    duration: 148,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    releaseYear: 2010,
    language: "English",
    ageRating: "T13",
  },
  {
    id: "2",
    title: "Interstellar",
    genre: ["Sci-Fi", "Drama"],
    duration: 169,
    rating: 8.6,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    releaseYear: 2014,
    language: "English",
    ageRating: "T13",
  },
  {
    id: "3",
    title: "Dune: Part Two",
    genre: ["Sci-Fi", "Adventure"],
    duration: 166,
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"],
    releaseYear: 2024,
    language: "English",
    ageRating: "T16",
  },
  {
    id: "4",
    title: "Oppenheimer",
    genre: ["Drama", "History"],
    duration: 180,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg",
    description:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    director: "Christopher Nolan",
    cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon"],
    releaseYear: 2023,
    language: "English",
    ageRating: "T18",
  },
  {
    id: "5",
    title: "The Batman",
    genre: ["Action", "Crime"],
    duration: 176,
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    description:
      "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    director: "Matt Reeves",
    cast: ["Robert Pattinson", "Zoë Kravitz", "Paul Dano"],
    releaseYear: 2022,
    language: "English",
    ageRating: "T16",
  },
  {
    id: "6",
    title: "Avatar: The Way of Water",
    genre: ["Sci-Fi", "Action"],
    duration: 192,
    rating: 7.6,
    poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/198vrF8k4X9vYWhMB3fyhiMiCcV.jpg",
    description:
      "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora and faces new threats.",
    director: "James Cameron",
    cast: ["Sam Worthington", "Zoe Saldaña", "Sigourney Weaver"],
    releaseYear: 2022,
    language: "English",
    ageRating: "T13",
  },
];

const cinemas = [
  { id: "c1", name: "CGV Vincom Center", city: "TP.HCM", address: "72 Lê Thánh Tôn, Quận 1" },
  { id: "c2", name: "Lotte Cinema Nowzone", city: "TP.HCM", address: "235 Nguyễn Văn Cừ, Quận 5" },
  { id: "c3", name: "CGV Hà Nội", city: "Hà Nội", address: "191 Bà Triệu, Hai Bà Trưng" },
  { id: "c4", name: "BHD Star Bitexco", city: "TP.HCM", address: "2 Hải Triều, Quận 1" },
];

// Generate showtimes for the next 7 days
const generateShowtimes = () => {
  const showtimes = [];
  const times = ["09:00", "11:30", "14:00", "16:30", "19:00", "21:30"];
  const today = new Date();

  movies.forEach((movie) => {
    cinemas.forEach((cinema) => {
      for (let d = 0; d < 7; d++) {
        const date = new Date(today);
        date.setDate(today.getDate() + d);
        const dateStr = date.toISOString().split("T")[0];

        // Pick 3 random times per movie/cinema/day
        const shuffled = times.sort(() => Math.random() - 0.5).slice(0, 3);
        shuffled.forEach((time) => {
          showtimes.push({
            id: uuidv4(),
            movieId: movie.id,
            cinemaId: cinema.id,
            date: dateStr,
            time,
            hall: `Hall ${Math.floor(Math.random() * 5) + 1}`,
            format: Math.random() > 0.5 ? "2D" : "3D",
            price: Math.random() > 0.5 ? 90000 : 120000,
            totalSeats: 80,
            bookedSeats: [],
          });
        });
      }
    });
  });

  return showtimes;
};

let showtimes = generateShowtimes();
const bookings = [];

// ─── ROUTES ──────────────────────────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Cinema Ticket API is running 🎬" });
});

// GET /api/movies — list all movies
app.get("/api/movies", (req, res) => {
  const { genre, search } = req.query;
  let result = [...movies];
  if (genre) result = result.filter((m) => m.genre.includes(genre));
  if (search)
    result = result.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
  res.json({ data: result, total: result.length });
});

// GET /api/movies/:id
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find((m) => m.id === req.params.id);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  res.json({ data: movie });
});

// GET /api/cinemas
app.get("/api/cinemas", (req, res) => {
  res.json({ data: cinemas });
});

// GET /api/showtimes?movieId=&date=&cinemaId=
app.get("/api/showtimes", (req, res) => {
  const { movieId, date, cinemaId } = req.query;
  let result = [...showtimes];
  if (movieId) result = result.filter((s) => s.movieId === movieId);
  if (date) result = result.filter((s) => s.date === date);
  if (cinemaId) result = result.filter((s) => s.cinemaId === cinemaId);

  // Attach movie and cinema info
  const enriched = result.map((s) => ({
    ...s,
    movie: movies.find((m) => m.id === s.movieId),
    cinema: cinemas.find((c) => c.id === s.cinemaId),
    availableSeats: s.totalSeats - s.bookedSeats.length,
  }));

  res.json({ data: enriched });
});

// GET /api/showtimes/:id/seats
app.get("/api/showtimes/:id/seats", (req, res) => {
  const showtime = showtimes.find((s) => s.id === req.params.id);
  if (!showtime) return res.status(404).json({ error: "Showtime not found" });

  // Generate seat map (8 rows x 10 cols)
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
  const seats = [];
  rows.forEach((row) => {
    for (let col = 1; col <= 10; col++) {
      const seatId = `${row}${col}`;
      seats.push({
        id: seatId,
        row,
        col,
        type: row === "H" ? "vip" : row >= "F" ? "couple" : "standard",
        status: showtime.bookedSeats.includes(seatId) ? "booked" : "available",
        price:
          row === "H"
            ? showtime.price * 1.5
            : row >= "F"
            ? showtime.price * 1.2
            : showtime.price,
      });
    }
  });

  res.json({ data: { showtime, seats } });
});

// POST /api/bookings
app.post("/api/bookings", (req, res) => {
  const { showtimeId, seats, customerName, customerEmail, customerPhone } = req.body;

  if (!showtimeId || !seats || !seats.length || !customerName || !customerEmail) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const showtime = showtimes.find((s) => s.id === showtimeId);
  if (!showtime) return res.status(404).json({ error: "Showtime not found" });

  // Check seat availability
  const alreadyBooked = seats.filter((s) => showtime.bookedSeats.includes(s));
  if (alreadyBooked.length > 0) {
    return res.status(409).json({ error: `Seats already booked: ${alreadyBooked.join(", ")}` });
  }

  // Book seats
  showtime.bookedSeats.push(...seats);

  const booking = {
    id: `BK${Date.now()}`,
    showtimeId,
    seats,
    customerName,
    customerEmail,
    customerPhone: customerPhone || "",
    movie: movies.find((m) => m.id === showtime.movieId),
    cinema: cinemas.find((c) => c.id === showtime.cinemaId),
    showtime: { date: showtime.date, time: showtime.time, hall: showtime.hall, format: showtime.format },
    totalAmount: seats.length * showtime.price,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  res.status(201).json({ data: booking });
});

// GET /api/bookings/:id
app.get("/api/bookings/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: "Booking not found" });
  res.json({ data: booking });
});

// GET /api/bookings?email=
app.get("/api/bookings", (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: "Email is required" });
  const result = bookings.filter((b) => b.customerEmail === email);
  res.json({ data: result });
});

// ─── START ────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🎬 Cinema API running on port ${PORT}`));

module.exports = app;
