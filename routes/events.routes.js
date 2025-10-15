import express from "express";
import {
  createEvent,
  eventCancellation,
  eventRegistration,
  eventSats,
  futureEvents,
  getEventInfo,
} from "../controllers/event.controller.js";
const router = express.Router();

router.post("/create-event", createEvent);
router.get("/future-events", futureEvents);
router.get("/:id", getEventInfo);
router.post("/register/:id", eventRegistration);
router.post("/cancel/:id", eventCancellation);
router.get("/stats/:id", eventSats);

export default router;
