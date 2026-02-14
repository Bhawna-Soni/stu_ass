import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function EditStudent() {
  const router = useRouter();
  const { id } = router.query;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    class_id: "",
    section_id: "",
    status: ""
  });
  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    let ignore = false;
    setLoading(true);
    setFormError("");

    fetch(`/api/students?id=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch student");
        return res.json();
      })
      .then((data) => {
        if (ignore) return;
        setForm({
          name: data.name ?? "",
          phone: data.phone ?? "",
          class_id: data.class_id ?? "",
          section_id: data.section_id ?? "",
          status: data.status ?? ""
        });

        if (data.class_id) {
          return fetch(`/api/sections?class_id=${data.class_id}`)
            .then((res) => {
              if (!res.ok) throw new Error("Failed to fetch sections");
              return res.json();
            })
            .then((sectionsData) => {
              if (!ignore) setSections(sectionsData);
            });
        } else {
          setSections([]);
        }
      })
      .catch(() => {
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
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    fetch("/api/classes")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch classes");
        return res.json();
      })
      .then((data) => {
        if (!ignore) setClasses(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!ignore) setClasses([]);
      });

    return () => { ignore = true; };
  }, [id]);

  const handleClassChange = async (e) => {
    const class_id = e.target.value;
    setForm({ ...form, class_id, section_id: "" });

    if (!class_id) {
      setSections([]);
      return;
    }
    try {
      const res = await fetch(`/api/sections?class_id=${class_id}`);
      if (!res.ok) throw new Error("Failed to load sections");
      const data = await res.json();
      setSections(Array.isArray(data) ? data : []);
    } catch {
      setSections([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!form.name || !form.phone || !form.class_id || !form.section_id || !form.status) {
      setFormError("All fields are required.");
      return;
    }

    setSubmitLoading(true);

    try {
      const response = await fetch("/api/students", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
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
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to update student");
      }

      router.push("/student");
    } catch (err) {
      setFormError(err?.message ?? "Failed to update student.");
      setSubmitLoading(false);
    }
  };

  const getId = (obj) => {
    return obj?.id ?? obj?.class_id ?? obj?.sec_id ?? "";
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Student</h1>

      {loading ? (
        <div className="my-6 text-center">Loading...</div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          {formError && (
            <div className="text-red-600 text-center">{formError}</div>
          )}

          <input
            type="text"
            placeholder="Student Name"
            value={form.name}
            className="w-full border p-2"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
            autoComplete="off"
          />

          <input
            type="text"
            placeholder="Phone"
            value={form.phone}
            className="w-full border p-2"
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
            required
            autoComplete="off"
          />

          <select
            value={form.class_id}
            onChange={handleClassChange}
            className="w-full border p-2"
            required
          >
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={getId(c)} value={getId(c)}>
                {c.class_name}
              </option>
            ))}
          </select>

          <select
            value={form.section_id}
            onChange={(e) =>
              setForm({ ...form, section_id: e.target.value })
            }
            className="w-full border p-2"
            required
            disabled={!form.class_id}
          >
            <option value="">Select Section</option>
            {sections.map((s) => (
              <option key={getId(s)} value={getId(s)}>
                {s.section_name}
              </option>
            ))}
          </select>

          <select
            value={form.status}
            onChange={e =>
              setForm({ ...form, status: e.target.value })
            }
            className="w-full border p-2"
            required
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded w-full"
            disabled={submitLoading}
            type="submit"
          >
            {submitLoading ? "Updating..." : "Update"}
          </button>
        </form>
      )}
    </div>
  );
}
