"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bookingController_1 = require("../controllers/bookingController");
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
const router = express_1.default.Router();
//  Create booking
router.post("/", bookingController_1.createBooking);
// Validate promo
router.post("/promo/validate", bookingController_1.validatePromo);
// Get all bookings
router.get("/", async (req, res) => {
    try {
        const bookings = await prismaClient_1.default.booking.findMany({
            include: { experience: true },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ bookings });
    }
    catch (err) {
        console.error("Error fetching bookings:", err);
        return res.status(500).json({ error: "Failed to fetch bookings" });
    }
});
// Get single booking
router.get("/:id", async (req, res) => {
    try {
        const booking = await prismaClient_1.default.booking.findUnique({
            where: { id: req.params.id },
            include: { experience: true },
        });
        if (!booking)
            return res.status(404).json({ error: "Booking not found" });
        return res.json({ booking });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to fetch booking" });
    }
});
exports.default = router;
