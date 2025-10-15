import express from "express";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import userRoute from "./routes/user.routes.js";
import eventRoute from "./routes/events.routes.js";
const app = express();

app.use(express.json());

app.use("/api/users", userRoute);
app.use("/api/events", eventRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  connectDB();
  console.log("Listening to port", PORT);
});
