import pool from "../../lib/db";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const { class_id } = req.query;

      if (class_id) {
       const [rows] = await pool.query(
          "SELECT * FROM sections WHERE class_id = ? AND status = 'Active'",
          [class_id]
        );
        return res.status(200).json(rows);
      }

     const [rows] = await pool.query(`
        SELECT sections.*, classes.class_name
        FROM sections
        LEFT JOIN classes ON sections.class_id = classes.id
        WHERE sections.status = 'Active'
      `);
      return res.status(200).json(rows);
    }

    if (req.method === "POST") {
      const { class_id, section_name } = req.body;

      if (
        !class_id ||
        !section_name ||
        typeof section_name !== "string" ||
        section_name.trim() === ""
      ) {
        return res.status(400).json({ message: "Class ID and Section name are required" });
      }

      try {
        await pool.query(
          "INSERT INTO sections (class_id, section_name) VALUES (?, ?)",
          [class_id, section_name.trim()]
        );
        return res.status(201).json({ message: "Section created" });
      } catch (error) {
        return res.status(500).json({ message: "2Database insert error", error: error.message });
      }
    }

    res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}
