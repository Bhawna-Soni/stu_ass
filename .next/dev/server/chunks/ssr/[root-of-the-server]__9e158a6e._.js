module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/react-dom [external] (react-dom, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react-dom", () => require("react-dom"));

module.exports = mod;
}),
"[project]/pages/student/edit/[id].jsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EditStudent
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
;
function EditStudent() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { id } = router.query;
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        name: "",
        phone: "",
        class_id: "",
        section_id: "",
        status: ""
    });
    const [classes, setClasses] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [sections, setSections] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [submitLoading, setSubmitLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Fetch student, class list, and section list
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!id) return;
        let ignore = false;
        setLoading(true);
        setFormError("");
        // Fetch student data first
        fetch(`/api/students?id=${id}`).then((res)=>{
            if (!res.ok) throw new Error("Failed to fetch student");
            return res.json();
        }).then((data)=>{
            if (ignore) return;
            setForm({
                name: data.name ?? "",
                phone: data.phone ?? "",
                class_id: data.class_id ?? "",
                section_id: data.section_id ?? "",
                status: data.status ?? ""
            });
            // If student has class_id, fetch sections for it (for editing)
            if (data.class_id) {
                return fetch(`/api/sections?class_id=${data.class_id}`).then((res)=>{
                    if (!res.ok) throw new Error("Failed to fetch sections");
                    return res.json();
                }).then((sectionsData)=>{
                    if (!ignore) setSections(sectionsData);
                });
            } else {
                setSections([]);
            }
        }).catch(()=>{
            if (!ignore) {
                setFormError("Failed to load student data.");
                setForm({
                    name: "",
                    phone: "",
                    class_id: "",
                    section_id: "",
                    status: ""
                });
                setSections([]);
            }
        }).finally(()=>{
            if (!ignore) setLoading(false);
        });
        // Fetch classes in parallel for the select dropdown
        fetch("/api/classes").then((res)=>{
            if (!res.ok) throw new Error("Failed to fetch classes");
            return res.json();
        }).then((data)=>{
            if (!ignore) setClasses(Array.isArray(data) ? data : []);
        }).catch(()=>{
            if (!ignore) setClasses([]);
        });
        return ()=>{
            ignore = true;
        };
    }, [
        id
    ]);
    // When user changes class, update sections dropdown and clear section_id
    const handleClassChange = async (e)=>{
        const class_id = e.target.value;
        setForm({
            ...form,
            class_id,
            section_id: ""
        });
        if (!class_id) {
            setSections([]);
            return;
        }
        try {
            const res = await fetch(`/api/sections?class_id=${class_id}`);
            if (!res.ok) throw new Error("Failed to load sections");
            const data = await res.json();
            setSections(Array.isArray(data) ? data : []);
        } catch  {
            setSections([]);
        }
    };
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setFormError("");
        // very basic validation
        if (!form.name || !form.phone || !form.class_id || !form.section_id || !form.status) {
            setFormError("All fields are required.");
            return;
        }
        setSubmitLoading(true);
        try {
            const response = await fetch("/api/students", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    adm_id: id,
                    name: form.name,
                    phone: form.phone,
                    class_id: form.class_id,
                    section_id: form.section_id,
                    status: form.status
                })
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                throw new Error(errorData.message || "Failed to update student");
            }
            router.push("/student");
        } catch (err) {
            setFormError(err?.message ?? "Failed to update student.");
            setSubmitLoading(false);
        }
    };
    // Helper for handling mapped value id
    const getId = (obj)=>{
        // Try id/class_id/sec_id
        return obj?.id ?? obj?.class_id ?? obj?.sec_id ?? "";
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "p-6 max-w-xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold mb-4",
                children: "Edit Student"
            }, void 0, false, {
                fileName: "[project]/pages/student/edit/[id].jsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "my-6 text-center",
                children: "Loading..."
            }, void 0, false, {
                fileName: "[project]/pages/student/edit/[id].jsx",
                lineNumber: 160,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                className: "space-y-4",
                autoComplete: "off",
                children: [
                    formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-red-600 text-center",
                        children: formError
                    }, void 0, false, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 164,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                        type: "text",
                        placeholder: "Student Name",
                        value: form.name,
                        className: "w-full border p-2",
                        onChange: (e)=>setForm({
                                ...form,
                                name: e.target.value
                            }),
                        required: true,
                        autoComplete: "off"
                    }, void 0, false, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 167,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                        type: "text",
                        placeholder: "Phone",
                        value: form.phone,
                        className: "w-full border p-2",
                        onChange: (e)=>setForm({
                                ...form,
                                phone: e.target.value
                            }),
                        required: true,
                        autoComplete: "off"
                    }, void 0, false, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 179,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        value: form.class_id,
                        onChange: handleClassChange,
                        className: "w-full border p-2",
                        required: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select Class"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/edit/[id].jsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, this),
                            classes.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                    value: getId(c),
                                    children: c.class_name
                                }, getId(c), false, {
                                    fileName: "[project]/pages/student/edit/[id].jsx",
                                    lineNumber: 199,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 191,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        value: form.section_id,
                        onChange: (e)=>setForm({
                                ...form,
                                section_id: e.target.value
                            }),
                        className: "w-full border p-2",
                        required: true,
                        disabled: !form.class_id,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select Section"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/edit/[id].jsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this),
                            sections.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                    value: getId(s),
                                    children: s.section_name
                                }, getId(s), false, {
                                    fileName: "[project]/pages/student/edit/[id].jsx",
                                    lineNumber: 216,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        value: form.status,
                        onChange: (e)=>setForm({
                                ...form,
                                status: e.target.value
                            }),
                        className: "w-full border p-2",
                        required: true,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select Status"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/edit/[id].jsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "Active",
                                children: "Active"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/edit/[id].jsx",
                                lineNumber: 231,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "Inactive",
                                children: "Inactive"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/edit/[id].jsx",
                                lineNumber: 232,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 222,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        className: "bg-blue-600 text-white px-4 py-2 rounded w-full",
                        disabled: submitLoading,
                        type: "submit",
                        children: submitLoading ? "Updating..." : "Update"
                    }, void 0, false, {
                        fileName: "[project]/pages/student/edit/[id].jsx",
                        lineNumber: 235,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/student/edit/[id].jsx",
                lineNumber: 162,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/student/edit/[id].jsx",
        lineNumber: 156,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9e158a6e._.js.map