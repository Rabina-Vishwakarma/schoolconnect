const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
const client = new MongoClient(process.env.MONGODB_URI);
const enquiries = client.db("schoolconnect").collection("enquiries");

app.use(cors({ origin: ["http://localhost:5173", "https://schoolconnect-gules.vercel.app"] }));
app.use(express.json());

const schools = require("./schools");
app.get("/api/schools", (req, res) => res.json(schools));

app.post("/api/enquiries", async (req, res) => {
  const { schoolId, name, email, phone, message } = req.body || {};
  const filled = [name, email, message].every(
    (v) => typeof v === "string" && v.trim(),
  );

  if (
    !filled ||
    !/^[0-9]{10}$/.test(phone) ||
    !schools.some((s) => s.id === schoolId)
  ) {
    return res.status(400).json({ error: "Please check your details." });
  }

  try {
    await enquiries.insertOne({
      schoolId,
      name,
      email,
      phone,
      message,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Could not save your enquiry." });
  }

  res.status(201).json({ message: "Enquiry received" });
});

app.listen(5000, () => console.log(`API running on ${process.env.VITE_API_URL}/api/schools`));
