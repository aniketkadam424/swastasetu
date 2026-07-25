import mongoose from "mongoose";

let isConnected = false;

const fallbackUri = "mongodb://127.0.0.1:27017/swastha";
const dbName = process.env.MONGODB_DBNAME || "swastha";

const connectWithUri = async (uri: string) => {
  const db = await mongoose.connect(uri, { dbName });
  isConnected = db.connections[0].readyState === 1;
  console.log(`✅ MongoDB connected successfully to ${db.connection.host}`);
};

export const connectDB = async () => {
  if (isConnected) {
    return;
  }

  const envUri = process.env.MONGODB_URI?.trim();

  if (envUri) {
    try {
      await connectWithUri(envUri);
      return;
    } catch (error: unknown) {
      console.error("❌ MongoDB connection failed using MONGODB_URI:", error);
      if (error instanceof Error && error.message.includes("querySrv ENOTFOUND")) {
        console.error(
          "DNS SRV lookup failed for your Atlas URI. Falling back to local MongoDB."
        );
      } else {
        console.error(
          "Unable to connect with the configured MONGODB_URI. Falling back to local MongoDB."
        );
      }
    }
  } else {
    console.warn(
      "⚠️  MONGODB_URI is not defined. Attempting to connect to local MongoDB at mongodb://127.0.0.1:27017/swastha."
    );
  }

  try {
    await connectWithUri(fallbackUri);
    console.log("✅ Connected to local MongoDB fallback.");
  } catch (fallbackError) {
    console.error("❌ Local MongoDB fallback also failed:", fallbackError);
    process.exit(1);
  }
};
