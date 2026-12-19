const express = require("express");
var cors = require("cors");
const bcrypt = require("bcrypt-nodejs");
const app = express();
const register = require("./controllers/register");
const signin = require("./controllers/signin");
const profile = require("./controllers/profile");
const image = require("./controllers/image");
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.json('Smart brain is running')
});

const knex = require("knex");
const PORT = process.env.PORT || 3000;
const db = knex({
  client: "pg",
  connection: process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
      }
    : {
         host: "127.0.0.1",
    port: 5432,
    user: "postgres",
    password: "0!Khm",
    database: "smart-brain",
      },
});


app.post("/signin", (req, res) => {
  signin.handleSignin(req, res, db, bcrypt);
});

app.post("/register", (req, res) => {
  register.handleRegister(req, res, db, bcrypt);
});

app.get("/profile/:id", (req, res) => {
  profile.handleProfileGet(req, res, db);
});

app.put("/image", (req, res) => {
  image.handleImage(req, res, db);
});


app.listen(PORT, () => {
  console.log(`app is running on port ${PORT}`);
});
