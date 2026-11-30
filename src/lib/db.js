import { MongoClient } from "mongodb";

const client = global._mongoClient || new MongoClient(process.env.MONGODB_URI);

if (process.env.NODE_ENV !== "production") {
  global._mongoClient = client;
}

const db = client.db(process.env.DB_NAME);

export { client, db };