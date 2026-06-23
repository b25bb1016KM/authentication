// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");

// const pool = require("./db/database");

// const app = express();

// app.use(cors());
// app.use(express.json());


// pool.query("SELECT NOW()")
// .then(() => {
//     console.log("Database connected");
// })
// .catch((err)=>{
//     console.log("Database error:", err);
// });


// app.get("/", (req,res)=>{
//     res.send("API running");
// });


// const PORT = 5000;

// app.listen(PORT,()=>{
//     console.log(`Server running on port ${PORT}`);
// });
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const pool = require("./db/database");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

pool.query("SELECT NOW()")
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.error("Database error:", err);
  });

app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});