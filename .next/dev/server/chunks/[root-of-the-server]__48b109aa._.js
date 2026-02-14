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
"[project]/pages/api/classes.js [api] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>handler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.js [api] (ecmascript)");
;
async function handler(req, res) {
    try {
        if (req.method === "GET") {
            // Only fetch classes with status 'Active'
            const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("SELECT * FROM classes WHERE status = 'Active'");
            return res.status(200).json(rows);
        }
        if (req.method === "POST") {
            const { class_name } = req.body;
            // Validate input
            if (!class_name || typeof class_name !== "string" || class_name.trim() === "") {
                return res.status(400).json({
                    message: "Class name is required"
                });
            }
            try {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$api$5d$__$28$ecmascript$29$__["default"].query("INSERT INTO classes (class_name) VALUES (?)", [
                    class_name.trim()
                ]);
                return res.status(201).json({
                    message: "Class created"
                });
            } catch (error) {
                return res.status(500).json({
                    message: "3Database insert error",
                    error: error.message
                });
            }
        }
        res.status(405).json({
            message: "Method not allowed"
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__48b109aa._.js.map