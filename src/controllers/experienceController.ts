import { Request, Response } from "express";
import prisma from "../utils/prismaClient";

// GET /api/experiences (already present)
export const getExperiences = async (req: Request, res: Response) => {
  try {
    const experiences = await prisma.experience.findMany({
      include: { slots: true },
    });
    res.json(experiences);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch experiences" });
  }
};

// GET /api/experiences/:id (detail + slots)
export const getExperienceById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const experience = await prisma.experience.findUnique({
        where: { id },
        include: { slots: true },
     });

    if (!experience) return res.status(404).json({ error: "Not found" });
    res.json(experience);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch experience" });
  }
};

// optional: create some slots if table empty for a given experience (for dev)
export const seedSlotsIfEmpty = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const count = await prisma.slot.count({ where: { experienceId: id }});
    if (count > 0) return res.json({ message: "Slots already exist" });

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
    await prisma.slot.createMany({ data: slots });
    res.json({ message: "Slots created." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed seeding slots" });
  }
};
