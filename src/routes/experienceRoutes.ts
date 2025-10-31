import express from "express";
import {
  getExperiences,
  getExperienceById,
  seedSlotsIfEmpty,
} from "../controllers/experienceController";

const router = express.Router();

router.get("/", getExperiences);
router.get("/:id", getExperienceById);
router.post("/:id/seed-slots", seedSlotsIfEmpty);

export default router;
