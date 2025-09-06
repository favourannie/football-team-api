require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose")
const footballRouter = require("./routes/footballRouter")
const PORT = process.env.PORT || 3467;
const app = express();
app.use(express.json());
app.use("/api/v1", footballRouter);

const db = process.env.DATABASE_URI;
require("./models/playerModel")
mongoose.connect(db).then(() => {
  console.log("Connected to Connection to database has been established successfully");
   app.listen(PORT, () => {
      console.log(`Server is running on Port: ${PORT}`);
    });
})
  .catch((error) => {
  console.error("Error connecting to database:", error.message);
});