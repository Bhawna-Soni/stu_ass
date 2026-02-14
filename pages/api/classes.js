import pool from "../../lib/db";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
     const [rows] = await pool.query(
        "SELECT * FROM classes WHERE status = 'Active'"
      );
      return res.status(200).json(rows);
    }

    if (req.method === "POST") {
      const { class_name } = req.body;

     if (!class_name || typeof class_name !== "string" || class_name.trim() === "") {
        return res.status(400).json({ message: "Class name is required" });
      }

      try {
        await pool.query(
          "INSERT INTO classes (class_name) VALUES (?)",
          [class_name.trim()]
        );
        return res.status(201).json({ message: "Class created" });
      } catch (error) {
        return res.status(500).json({ message: "3Database insert error", error: error.message });
      }
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}
