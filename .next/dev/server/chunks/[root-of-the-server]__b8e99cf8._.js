module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/pages-api-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/pages/api/students.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
(()=>{
    const e = new Error("Cannot find module '../../../lib/db'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
;
async function handler(req, res) {
    if (req.method === "GET") {
        try {
            const [rows] = await pool.query("SELECT `id`, `name`, `email`, `course`, `created_at`, `updated_at`, `is_deleted` FROM `students` ORDER BY id DESC");
            return res.status(200).json(rows);
        } catch (error) {
            console.error("GET /students error:", error);
            return res.status(500).json({
                message: "Internal server error"
            });
        }
    }
    if (req.method === "POST") {
        let { id, name, email, course } = req.body;
        if (typeof id === "string") id = Number(id);
        if (!name || !email || !course) {
            return res.status(400).json({
                message: "Missing required fields."
            });
        }
        if (id) {
            try {
                const [result] = await pool.query("UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?", [
                    name,
                    email,
                    course,
                    id
                ]);
                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        message: "Student not found."
                    });
                }
                const [updatedRows] = await pool.query("SELECT `id`, `name`, `email`, `course`, `created_at`, `updated_at`, `is_deleted` FROM `students` WHERE id = ?", [
                    id
                ]);
                return res.status(200).json({
                    message: "Student updated successfully",
                    student: updatedRows[0] || null
                });
            } catch (error) {
                console.error("POST /students update error:", error);
                return res.status(500).json({
                    message: "Internal server error"
                });
            }
        } else {
            try {
                const [insertResult] = await pool.query("INSERT INTO students (name, email, course) VALUES (?, ?, ?)", [
                    name,
                    email,
                    course
                ]);
                const [newStudentRows] = await pool.query("SELECT `id`, `name`, `email`, `course`, `created_at`, `updated_at`, `is_deleted` FROM `students` WHERE id = ?", [
                    insertResult.insertId
                ]);
                return res.status(201).json({
                    message: "Student added successfully",
                    student: newStudentRows[0] || null
                });
            } catch (error) {
                if (error.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already exists."
                    });
                }
                console.error("POST /students insert error:", error);
                return res.status(500).json({
                    message: "Internal server error"
                });
            }
        }
    }
    if (req.method === "DELETE") {
        const id = req.query.id ? Number(req.query.id) : undefined;
        if (!id) {
            return res.status(400).json({
                message: "Missing student id."
            });
        }
        try {
            const [result] = await pool.query("DELETE FROM students WHERE id = ?", [
                id
            ]);
            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found."
                });
            }
            return res.status(200).json({
                message: "Student deleted successfully"
            });
        } catch (error) {
            console.error("DELETE /students error:", error);
            return res.status(500).json({
                message: "Internal server error"
            });
        }
    }
    res.setHeader("Allow", [
        "GET",
        "POST",
        "DELETE"
    ]);
    return res.status(405).json({
        message: "405 Method Not Allowed"
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b8e99cf8._.js.map