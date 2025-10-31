"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePromo = exports.createBooking = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// 🎯 CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const { experienceId, selectedDate, selectedTime, quantity, userName, userEmail, totalAmount, promoCode, slotId, } = req.body;
        //  Validate experience exists
        const experience = await prisma.experience.findUnique({
            where: { id: experienceId },
        });
        if (!experience) {
            return res.status(400).json({ error: "Invalid experience ID" });
        }
        //  If slotId provided, validate it
        let slot = null;
        if (slotId) {
            slot = await prisma.slot.findUnique({ where: { id: slotId } });
            if (!slot) {
                return res.status(400).json({ error: "Invalid slot ID" });
            }
        }
        //  Create booking safely
        const booking = await prisma.booking.create({
            data: {
                experienceId,
                userName,
                userEmail,
                totalAmount,
                promoCode,
                selectedDate: selectedDate ? String(selectedDate) : null,
                selectedTime: selectedTime ? String(selectedTime) : null,
                quantity: quantity ? Number(quantity) : 1,
                status: "confirmed",
                slotId: slotId || null, // Link to Slot table
            },
            include: {
                slot: true, // Return full slot details too
            },
        });
        return res.status(201).json({ success: true, booking });
    }
    catch (error) {
        console.error("Booking error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
exports.createBooking = createBooking;
//  VALIDATE PROMO CODE
const validatePromo = async (req, res) => {
    try {
        const { code, amount } = req.body;
        const promo = await prisma.promo.findUnique({ where: { code } });
        if (!promo || !promo.active) {
            return res.json({ valid: false });
        }
        let finalAmount = amount;
        if (promo.type === "PERCENTAGE") {
            finalAmount = amount - (amount * promo.discount) / 100;
        }
        else if (promo.type === "FLAT") {
            finalAmount = Math.max(0, amount - promo.discount);
        }
        return res.json({ valid: true, finalAmount });
    }
    catch (error) {
        console.error("Promo validation error:", error);
        res.status(400).json({ valid: false });
    }
};
exports.validatePromo = validatePromo;
