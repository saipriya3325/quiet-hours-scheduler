 
import clientPromise from "../../../lib/mongodb";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    const client = await clientPromise;
    const db = client.db("quiet-hours");
    const blocks = db.collection("blocks");

    const { startTime, endTime, userId } = req.body;

    const newBlock = {
      userId,
      blockId: uuidv4(),
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      notified: false,
      createdAt: new Date(),
    };

    await blocks.insertOne(newBlock);
    return res.status(201).json({ block: newBlock });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create block" });
  }
}
