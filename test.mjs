import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri);

try {
  await client.connect();
  console.log("MongoDB Connected Successfully ✅");
} catch (error) {
  console.log("Connection Error ❌");
  console.log(error.message);
} finally {
  await client.close();
}