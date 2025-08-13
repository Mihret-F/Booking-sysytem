const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/database");
//const bookingRoutes = require("./routes/bookingRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

//app.use("/api/bookings", bookingRoutes);

sequelize.sync({ alter: true })
  .then(() => console.log("📦 Database & tables synced"))
  .catch(err => console.error("❌ Sync error:", err));

app.get("/", (req, res) => res.send("Danakil Hotel Backend Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
