import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;

console.log("URI exists:", !!uri);
console.log("URI:", uri);

if (!uri) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);

    global._mongoClientPromise = client
      .connect()
      .then((client) => {
        console.log("✅ MongoDB Connected");
        return client;
      })
      .catch((err) => {
        console.error("❌ MongoDB Error:", err);
        throw err;
      });
  }

  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);

  clientPromise = client
    .connect()
    .then((client) => {
      console.log("✅ MongoDB Connected");
      return client;
    })
    .catch((err) => {
      console.error("❌ MongoDB Error:", err);
      throw err;
    });
}

export default clientPromise;