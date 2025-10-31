"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSlotsIfEmpty = exports.getExperienceById = exports.getExperiences = void 0;
const prismaClient_1 = __importDefault(require("../utils/prismaClient"));
// GET /api/experiences 
const getExperiences = async (req, res) => {
    try {
        const experiences = await prismaClient_1.default.experience.findMany({
            include: { slots: true },
        });
        res.json(experiences);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch experiences" });
    }
};
exports.getExperiences = getExperiences;
// GET /api/experiences/:id (detail + slots)
const getExperienceById = async (req, res) => {
    const { id } = req.params;
    try {
        const experience = await prismaClient_1.default.experience.findUnique({
            where: { id },
            include: { slots: true },
        });
        if (!experience)
            return res.status(404).json({ error: "Not found" });
        res.json(experience);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch experience" });
    }
};
exports.getExperienceById = getExperienceById;
// optional: create some slots if table empty for a given experience (for dev)
const seedSlotsIfEmpty = async (req, res) => {
    const { id } = req.params;
    try {
        const count = await prismaClient_1.default.slot.count({ where: { experienceId: id } });
        if (count > 0)
            return res.json({ message: "Slots already exist" });
        const now = new Date();
        const slots = [];
        for (let i = 1; i <= 10; i++) {
            const d = new Date(now);
            d.setDate(now.getDate() + i);
            slots.push({
                date: d,
                experienceId: id,
            });
        }
        await prismaClient_1.default.slot.createMany({ data: slots });
        res.json({ message: "Slots created." });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed seeding slots" });
    }
};
exports.seedSlotsIfEmpty = seedSlotsIfEmpty;
