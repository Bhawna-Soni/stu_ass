import pool from "../../lib/db";

export default async function handler(req, res) {
  try {
    if (req.method === "GET" && !req.query.id) {
      const [rows] = await pool.query(`
        SELECT 
          s.adm_id, 
          s.name, 
          s.class_id, 
          c.class_name,   -- JOIN with classes for class_name
          s.section_id, 
          sec.section_name, -- JOIN with sections for section_name
          s.phone, 
          s.status, 
          s.created_at, 
          s.updated_at, 
          s.is_deleted
        FROM students s
        LEFT JOIN classes c ON s.class_id = c.class_id
        LEFT JOIN sections sec ON s.section_id = sec.sec_id
        WHERE s.is_deleted = 0
        ORDER BY s.adm_id DESC
      `);
      return res.status(200).json(rows);
    }

   if (req.method === "GET" && req.query.id) {
      const { id } = req.query;
      const studentId = Array.isArray(id) ? id[0] : id;

      const [rows] = await pool.query(
        `
        SELECT 
          s.adm_id, 
          s.name, 
          s.class_id, 
          c.class_name,
          s.section_id, 
          sec.section_name,
          s.phone, 
          s.status, 
          s.created_at, 
          s.updated_at, 
          s.is_deleted
        FROM students s
        LEFT JOIN classes c ON s.class_id = c.class_id
        LEFT JOIN sections sec ON s.section_id = sec.sec_id
        WHERE s.adm_id = ? AND s.is_deleted = 0
        LIMIT 1
        `,
        [studentId]
      );
      if (rows.length === 0) {
        return res.status(404).json({ message: "Student not found" });
      }
      return res.status(200).json(rows[0]);
    }

    if (req.method === "POST") {
     if (!req.body || typeof req.body !== "object") {
        return res.status(400).json({ message: "Invalid request body" });
      }

      const { name, phone, class_id, section_id, status } = req.body;
      if (!name || !phone || !class_id || !section_id || !status) {
        return res.status(400).json({ message: "All fields are required" });
      }

      try {
        const [classRows] = await pool.query(
          "SELECT class_id FROM classes WHERE class_id = ? ",
          [class_id]
        );
        if (classRows.length === 0) {
          return res.status(400).json({ message: "3Invalid class. This class does not exist or is not active." });
        }

        const [sectionRows] = await pool.query(
          "SELECT sec_id FROM sections WHERE sec_id = ? AND class_id = ?",
          [section_id, class_id]
        );
        if (sectionRows.length === 0) {
          return res.status(400).json({ message: "2Invalid section. This section does not exist, does not belong to this class, or is not active." });
        }

        await pool.query(
          `INSERT INTO students (name, phone, class_id, section_id, status, is_deleted)
           VALUES (?, ?, ?, ?, ?, 0)`,
          [name, phone, class_id, section_id, status]
        );
        return res.status(201).json({ message: "Student added" });
      } catch (insertErr) {
        if (
          insertErr.code === "ER_NO_REFERENCED_ROW_2" ||
          insertErr.code === "ER_ROW_IS_REFERENCED_2" ||
          (insertErr.message && insertErr.message.includes("a foreign key constraint fails"))
        ) {
          return res.status(400).json({
            message: "Section or class reference invalid (foreign key constraint). Please ensure the class and section exist and are active.",
            error: insertErr.message,
          });
        }
        return res.status(500).json({
          message: "1Database insert error",
          error: insertErr.message,
        });
      }
    }

    if (req.method === "PUT") {
      if (!req.body || typeof req.body !== "object") {
        return res.status(400).json({ message: "Invalid request body" });
      }
      const { adm_id, name, phone, class_id, section_id, status } = req.body;
      if (
        !adm_id ||
        !name ||
        !phone ||
        !class_id ||
        !section_id ||
        !status
      ) {
        return res.status(400).json({ message: "All fields are required" });
      }

      try {
        const [classRows] = await pool.query(
          "SELECT class_id FROM classes WHERE class_id = ? AND status = 'Active'",
          [class_id]
        );
        if (classRows.length === 0) {
          return res.status(400).json({ message: "Invalid class. This class does not exist or is not active." });
        }
        // Check section exists, belongs to class, and is active
        // const [sectionRows] = await pool.query(
        //   "SELECT sec_id FROM sections WHERE sec_id = ? AND class_id = ? ",
        //   [section_id, class_id]
        // );
        // if (sectionRows.length === 0) {
        //   return res.status(400).json({ message: "1Invalid section. This section does not exist, does not belong to this class, or is not active." });
        // }

        const [result] = await pool.query(
          `UPDATE students
           SET name=?, phone=?, class_id=?, section_id=?, status=?
           WHERE adm_id=? AND is_deleted=0`,
          [name, phone, class_id, section_id, status, adm_id]
        );
        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Student not found or already deleted" });
        }
        return res.status(200).json({ message: "Student updated" });
      } catch (updateErr) {
        if (
          updateErr.code === "ER_NO_REFERENCED_ROW_2" ||
          updateErr.code === "ER_ROW_IS_REFERENCED_2" ||
          (updateErr.message && updateErr.message.includes("a foreign key constraint fails"))
        ) {
          return res.status(400).json({
            message: "Section or class reference invalid (foreign key constraint). Please ensure the class and section exist and are active.",
            error: updateErr.message,
          });
        }
        return res.status(500).json({
          message: "Database update error",
          error: updateErr.message,
        });
      }
    }

    if (req.method === "DELETE") {
      let { id } = req.query;
      if (!id) {
        return res.status(400).json({ message: "Missing id parameter" });
      }
      if (Array.isArray(id)) {
        id = id[0];
      }
      try {
        const [result] = await pool.query(
          "UPDATE students SET is_deleted=1 WHERE adm_id=? AND is_deleted=0",
          [id]
        );
        if (result.affectedRows === 0) {
          return res.status(404).json({ message: "Student not found or already deleted" });
        }
        return res.status(200).json({ message: "Deleted" });
      } catch (deleteErr) {
        return res.status(500).json({
          message: "Database delete error",
          error: deleteErr.message,
        });
      }
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
}
