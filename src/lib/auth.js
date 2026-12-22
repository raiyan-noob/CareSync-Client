import dns from "node:dns";
import dnsPromises from "node:dns/promises";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// Ensure MongoDB Atlas SRV lookup resolves reliably on Windows networks
dns.setServers(["8.8.8.8", "1.1.1.1"]);
dnsPromises.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const dbName = process.env.MONGODB_DB_NAME || "CareSync";

// Reuse MongoClient across hot reloads in Next.js dev mode (recreate if URI changed)
const globalForMongo = globalThis;
if (!globalForMongo._careSyncMongoClient || globalForMongo._careSyncMongoUri !== mongoUri) {
  globalForMongo._careSyncMongoClient = new MongoClient(mongoUri);
  globalForMongo._careSyncMongoUri = mongoUri;
}

const client = globalForMongo._careSyncMongoClient;
// Warm up connection pool immediately
client.connect().catch(() => {});
const db = client.db(dbName);

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  trustedOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    process.env.NEXT_PUBLIC_APP_URL,
    process.env.BETTER_AUTH_URL,
  ].filter(Boolean),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "patient",
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
});
