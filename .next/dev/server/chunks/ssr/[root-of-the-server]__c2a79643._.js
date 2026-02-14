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
"[project]/pages/student/add.jsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/router.js [ssr] (ecmascript)");
;
;
;
function AddStudent() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    // Use only the explicit fields per provided table structure
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        name: "",
        phone: "",
        class_id: "",
        section_id: ""
    });
    // Classes: [{ class_id, class_name, status, created_at, updated_at }]
    const [classes, setClasses] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    // Sections: [{ sec_id, class_id, section_name, status, created_at, updated_at }]
    const [sections, setSections] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Fetch only explicit columns for classes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        async function fetchClasses() {
            setLoading(true);
            try {
                const res = await fetch("/api/classes");
                if (!res.ok) throw new Error("Failed to fetch classes");
                // API should return [{ class_id, class_name, status, created_at, updated_at }]
                const data = await res.json();
                setClasses(Array.isArray(data) ? data : []);
            } catch (err) {
                setClasses([]);
            } finally{
                setLoading(false);
            }
        }
        fetchClasses();
    }, []);
    // Fetch only explicit columns for sections for the selected class
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        async function fetchSections() {
            if (!form.class_id) {
                setSections([]);
                return;
            }
            try {
                const res = await fetch(`/api/sections?class_id=${form.class_id}`);
                if (!res.ok) throw new Error("Failed to fetch sections");
                // API should return [{ sec_id, class_id, section_name, status, created_at, updated_at }]
                const data = await res.json();
                setSections(Array.isArray(data) ? data : []);
            } catch (err) {
                setSections([]);
            }
        }
        if (form.class_id) {
            fetchSections();
        }
    }, [
        form.class_id
    ]);
    // Handle form changes using explicit attributes
    const handleChange = (e)=>{
        const { name, value } = e.target;
        setForm((prev)=>{
            // Reset section_id when class_id is changed
            if (name === "class_id") {
                return {
                    ...prev,
                    class_id: value,
                    section_id: ""
                };
            }
            return {
                ...prev,
                [name]: value
            };
        });
        setFormError("");
        setSuccess(false);
    };
    // Validate only explicit required fields (not status, as that's hardcoded)
    const validateForm = ()=>{
        if (!form.name.trim() || !form.phone.trim() || !form.class_id || !form.section_id) {
            setFormError("All fields are required.");
            return false;
        }
        return true;
    };
    // Submit new student using explicit columns with status hardcoded to 'Active'
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        setFormError("");
        try {
            const toSend = {
                name: form.name.trim(),
                phone: form.phone.trim(),
                class_id: form.class_id,
                section_id: form.section_id,
                status: "Active"
            };
            const res = await fetch("/api/students", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(toSend)
            });
            if (!res.ok) {
                const data = await res.json();
                setFormError(data?.message || "Failed to add student.");
                setLoading(false);
                return;
            }
            setSuccess(true);
            setTimeout(()=>{
                router.push("/student");
            }, 800);
        } catch (err) {
            setFormError("Unexpected error. Try again.");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "p-6 max-w-xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold mb-4",
                children: "Add Student"
            }, void 0, false, {
                fileName: "[project]/pages/student/add.jsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                className: "space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                        type: "text",
                        name: "name",
                        placeholder: "Name",
                        className: "w-full border p-2",
                        value: form.name,
                        onChange: handleChange,
                        disabled: loading
                    }, void 0, false, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                        type: "text",
                        name: "phone",
                        placeholder: "Phone",
                        className: "w-full border p-2",
                        value: form.phone,
                        onChange: (e)=>{
                            // Only allow digits, optional leading +, spaces, and dashes using regex
                            const val = e.target.value;
                            if (/^(\+)?[\d\s-]*$/.test(val)) {
                                handleChange(e);
                            }
                        },
                        disabled: loading
                    }, void 0, false, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        name: "class_id",
                        className: "w-full border p-2",
                        onChange: handleChange,
                        value: form.class_id,
                        disabled: loading || classes.length === 0,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select Class"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/add.jsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            classes.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                    value: c.class_id,
                                    children: c.class_name
                                }, c.class_id, false, {
                                    fileName: "[project]/pages/student/add.jsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        name: "section_id",
                        className: "w-full border p-2",
                        onChange: handleChange,
                        value: form.section_id,
                        disabled: loading || !form.class_id || sections.length === 0,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: "",
                                children: "Select Section"
                            }, void 0, false, {
                                fileName: "[project]/pages/student/add.jsx",
                                lineNumber: 181,
                                columnNumber: 11
                            }, this),
                            sections.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                    value: s.sec_id,
                                    children: s.section_name
                                }, s.sec_id, false, {
                                    fileName: "[project]/pages/student/add.jsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-red-600",
                        children: formError
                    }, void 0, false, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 190,
                        columnNumber: 11
                    }, this),
                    success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-green-600",
                        children: "Student added! Redirecting..."
                    }, void 0, false, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 194,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "bg-green-600 text-white px-4 py-2 rounded w-full",
                        disabled: loading,
                        children: loading ? "Saving..." : "Save"
                    }, void 0, false, {
                        fileName: "[project]/pages/student/add.jsx",
                        lineNumber: 197,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/student/add.jsx",
                lineNumber: 132,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/student/add.jsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = AddStudent;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c2a79643._.js.map