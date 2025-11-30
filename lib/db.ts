import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;
console.log(MONGODB_URI);

if (!MONGODB_URI) {
  throw new Error("Please add MONGODB_URI to .env file");
}

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected:", conn.connection.host);
  } catch (err) {
    console.error(err);
  }
};
