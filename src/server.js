// import express and others package library to use
import { config } from "dotenv";
import express from "express";

// import routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

// generate config to use the dotenv package
config();

// generate the express app by connecting to express
const app = express();

// using app to handle data and parse data from the req
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// generate port for the server to run on
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

// setting up the APIs end point
// everything relates to app use the app.use()
app.use("/auth", authRoutes);
app.use("/user", userRoutes);
