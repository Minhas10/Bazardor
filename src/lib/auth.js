import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI ?? "";

// Reuse one MongoClient across hot reloads (dev server).
const globalForMongo = globalThis;
if (!globalForMongo.__BAZARDOR_MONGO_CLIENT__) {
  globalForMongo.__BAZARDOR_MONGO_CLIENT__ = new MongoClient(MONGODB_URI);
}
const client = globalForMongo.__BAZARDOR_MONGO_CLIENT__;

// Transactions need a replica set (Atlas is one), so { client } is only
// passed to the adapter when the connection string points at one.
function isReplicaSetUri(uri) {
  if (uri.startsWith("mongodb+srv://")) return true; // Atlas
  if (/[?&]replicaSet=/i.test(uri)) return true;

  const withoutScheme = uri.replace(/^mongodb(\+srv)?:\/\//i, "");
  const hostPortion = withoutScheme.split("/")[0];
  const hosts = hostPortion.slice(hostPortion.lastIndexOf("@") + 1).split(",");
  return hosts.filter(Boolean).length > 1; // several hosts = replica set
}

const adapterConfig = isReplicaSetUri(MONGODB_URI) ? { client } : undefined;

// Register a social provider only when both of its keys exist.
const socialProviders = {};
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  socialProviders.github = {
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  };
}

export const auth = betterAuth({
  database: mongodbAdapter(client.db(), adapterConfig),
  // No email verification and no forgot password: the assignment forbids them.
  emailAndPassword: {
    enabled: true,
  },
  socialProviders,
  plugins: [nextCookies()], // must be the last plugin
});
