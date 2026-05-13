import { app } from "./server.js";
import mongoose from "mongoose";

const port = process.env.PORT || 3000;

try {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");
  app.listen(port, () => {
    console.log(`Running in http://localhost:${port}`);
  });
} catch (error) {
  console.error("Error connecting to MongoDB:", error);
}
