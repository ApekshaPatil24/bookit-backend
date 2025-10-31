import express from "express";
import { createBooking, validatePromo } from "../controllers/bookingController";
import prisma from "../utils/prismaClient";

const router = express.Router();

// ✅ Create booking
router.post("/", createBooking);

// ✅ Validate promo
router.post("/promo/validate", validatePromo);

// ✅ Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      include: { experience: true },
      orderBy: { createdAt: "desc" },
    });
    return res.json({ bookings });
  } catch (err) {
    console.error("Error fetching bookings:", err);
    return res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

// ✅ Get single booking
router.get("/:id", async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
      include: { experience: true },
    });

    if (!booking) return res.status(404).json({ error: "Booking not found" });

    return res.json({ booking });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch booking" });
  }
});

export default router;
