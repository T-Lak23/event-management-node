import { Event } from "../models/event.model.js";
import { User } from "../models/user.model.js";

export const createEvent = async (req, res) => {
  try {
    const { title, date, location, capacity } = req.body;
    if (!title || !date || !location || !capacity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (capacity < 1 || capacity > 1000) {
      return res
        .status(400)
        .json({ message: "Capacity must be between 1 and 1000" });
    }

    const dateOfEvent = new Date(date);
    if (isNaN(dateOfEvent)) {
      return res.status(400).json({ message: "Date is not valid" });
    }
    const event = new Event({
      title,
      date: dateOfEvent,
      location,
      capacity,
      registrations: [],
    });
    await event.save();
    res.status(201).json({ message: "New event creaetd", eventId: event._id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getEventInfo = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id).populate(
      "registrations",
      "name email"
    );
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const eventRegistration = async (req, res) => {
  try {
    const { userId } = req.body;
    const { id } = req.params;
    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: "Event do not exists" });
    }
    if (event.registrations.length >= event.capacity) {
      return res.status(400).json({ message: "Event is full" });
    }
    if (event.registrations.includes(userId)) {
      return res.status(409).json({ message: "User already registered" });
    }

    await Event.updateOne(
      { _id: id },
      { $addToSet: { registrations: userId } }
    );

    res.status(200).json({ message: "Registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const eventCancellation = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (!event.registrations.includes(userId)) {
      return res
        .status(404)
        .json({ message: "User is not registered for the event" });
    }

    await Event.updateOne({ _id: id }, { $pull: { registrations: userId } });
    res.status(200).json({ message: "Registration cancelled" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const futureEvents = async (req, res) => {
  try {
    const now = new Date();
    let events = await Event.find({ date: { $gt: now } });
    events = events.sort((a, b) => {
      if (a.date !== b.date) {
        return a.date - b.date;
      }
      return a.location.localeCompare(b.location);
    });

    res.status(200).json({ message: "Upcoming events", events });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const eventSats = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await Event.findById(id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    const totalRegistrations = event.registrations.length;
    const remainingCapacity = event.capacity - totalRegistrations;
    const percentageCapacityUsed = (totalRegistrations / event.capacity) * 100;
    res.status(200).json({
      totalRegistrations,
      remainingCapacity,
      percentageCapacityUsed,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
