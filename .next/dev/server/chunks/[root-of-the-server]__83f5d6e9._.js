module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/db.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mysql2$2f$promise__$5b$external$5d$__$28$mysql2$2f$promise$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mysql2$29$__ = __turbopack_context__.i("[externals]/mysql2/promise [external] (mysql2/promise, cjs, [project]/node_modules/mysql2)");
;
const pool = __TURBOPACK__imported__module__$5b$externals$5d2f$mysql2$2f$promise__$5b$external$5d$__$28$mysql2$2f$promise$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mysql2$29$__["default"].createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "student_db"
});
const __TURBOPACK__default__export__ = pool;
 // import mysql from "mysql2/promise";
 // const pool = mysql.createPool({
 //   host: process.env.DB_HOST,
 //   user: process.env.DB_USER,
 //   password: process.env.DB_PASSWORD,
 //   database: process.env.DB_NAME,
 //   port: process.env.DB_PORT,
 // });
 // export default pool;
}),
"[project]/pages/api/students.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.js [api] (ecmascript)");
;
async function handler(req, res) {
    try {
        // GET ALL STUDENTS: join with classes and sections to get class_name and section_name
        if (req.method === "GET" && !req.query.id) {
            const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query(`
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
        // GET SINGLE STUDENT: join with classes and sections to get class_name and section_name
        if (req.method === "GET" && req.query.id) {
            const { id } = req.query;
            const studentId = Array.isArray(id) ? id[0] : id;
            const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query(`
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
        `, [
                studentId
            ]);
            if (rows.length === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }
            return res.status(200).json(rows[0]);
        }
        // CREATE NEW STUDENT (adm_id is auto-increment usually!)
        if (req.method === "POST") {
            // Only parse JSON
            if (!req.body || typeof req.body !== "object") {
                return res.status(400).json({
                    message: "Invalid request body"
                });
            }
            const { name, phone, class_id, section_id, status } = req.body;
            if (!name || !phone || !class_id || !section_id || !status) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }
            // Validate class and section using required fields
            try {
                // Check class exists/active using required explicit fields
                const [classRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("SELECT class_id FROM classes WHERE class_id = ? ", [
                    class_id
                ]);
                if (classRows.length === 0) {
                    return res.status(400).json({
                        message: "3Invalid class. This class does not exist or is not active."
                    });
                }
                // Check section exists, belongs to class, and active using required explicit fields
                const [sectionRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("SELECT sec_id FROM sections WHERE sec_id = ? AND class_id = ?", [
                    section_id,
                    class_id
                ]);
                if (sectionRows.length === 0) {
                    return res.status(400).json({
                        message: "2Invalid section. This section does not exist, does not belong to this class, or is not active."
                    });
                }
                // Proceed to insert using explicit fields
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query(`INSERT INTO students (name, phone, class_id, section_id, status, is_deleted)
           VALUES (?, ?, ?, ?, ?, 0)`, [
                    name,
                    phone,
                    class_id,
                    section_id,
                    status
                ]);
                return res.status(201).json({
                    message: "Student added"
                });
            } catch (insertErr) {
                // Foreign key or constraint error handler
                if (insertErr.code === "ER_NO_REFERENCED_ROW_2" || insertErr.code === "ER_ROW_IS_REFERENCED_2" || insertErr.message && insertErr.message.includes("a foreign key constraint fails")) {
                    return res.status(400).json({
                        message: "Section or class reference invalid (foreign key constraint). Please ensure the class and section exist and are active.",
                        error: insertErr.message
                    });
                }
                return res.status(500).json({
                    message: "1Database insert error",
                    error: insertErr.message
                });
            }
        }
        // UPDATE STUDENT (by adm_id)
        if (req.method === "PUT") {
            if (!req.body || typeof req.body !== "object") {
                return res.status(400).json({
                    message: "Invalid request body"
                });
            }
            const { adm_id, name, phone, class_id, section_id, status } = req.body;
            if (!adm_id || !name || !phone || !class_id || !section_id || !status) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }
            // Validate class/section using explicit fields
            try {
                // Check class exists and is active
                const [classRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("SELECT class_id FROM classes WHERE class_id = ? AND status = 'Active'", [
                    class_id
                ]);
                if (classRows.length === 0) {
                    return res.status(400).json({
                        message: "Invalid class. This class does not exist or is not active."
                    });
                }
                // Check section exists, belongs to class, and is active
                // const [sectionRows] = await pool.query(
                //   "SELECT sec_id FROM sections WHERE sec_id = ? AND class_id = ? ",
                //   [section_id, class_id]
                // );
                // if (sectionRows.length === 0) {
                //   return res.status(400).json({ message: "1Invalid section. This section does not exist, does not belong to this class, or is not active." });
                // }
                // Proceed to update student using explicit fields
                const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query(`UPDATE students
           SET name=?, phone=?, class_id=?, section_id=?, status=?
           WHERE adm_id=? AND is_deleted=0`, [
                    name,
                    phone,
                    class_id,
                    section_id,
                    status,
                    adm_id
                ]);
                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        message: "Student not found or already deleted"
                    });
                }
                return res.status(200).json({
                    message: "Student updated"
                });
            } catch (updateErr) {
                // Foreign key or constraint error handler
                if (updateErr.code === "ER_NO_REFERENCED_ROW_2" || updateErr.code === "ER_ROW_IS_REFERENCED_2" || updateErr.message && updateErr.message.includes("a foreign key constraint fails")) {
                    return res.status(400).json({
                        message: "Section or class reference invalid (foreign key constraint). Please ensure the class and section exist and are active.",
                        error: updateErr.message
                    });
                }
                return res.status(500).json({
                    message: "Database update error",
                    error: updateErr.message
                });
            }
        }
        // SOFT DELETE STUDENT by adm_id
        if (req.method === "DELETE") {
            let { id } = req.query;
            if (!id) {
                return res.status(400).json({
                    message: "Missing id parameter"
                });
            }
            if (Array.isArray(id)) {
                id = id[0];
            }
            try {
                const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("UPDATE students SET is_deleted=1 WHERE adm_id=? AND is_deleted=0", [
                    id
                ]);
                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        message: "Student not found or already deleted"
                    });
                }
                return res.status(200).json({
                    message: "Deleted"
                });
            } catch (deleteErr) {
                return res.status(500).json({
                    message: "Database delete error",
                    error: deleteErr.message
                });
            }
        }
        // Method not allowed
        return res.status(405).json({
            message: "Method not allowed"
        });
    } catch (err) {
        return res.status(500).json({
            message: "Server error",
            error: err.message
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__83f5d6e9._.js.map