import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import experienceRoutes from "./routes/experienceRoutes";
import bookingRoutes from "./routes/bookingRoutes";


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ ROUTES
app.use("/api/experiences", experienceRoutes);
app.use("/api/bookings", bookingRoutes);

// ✅ TEST ROUTE (add this below routes)
app.get("/", (req, res) => {
  res.send("API is running ✅");
});

export default app;
