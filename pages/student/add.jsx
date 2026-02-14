import { useEffect, useState } from "react";
import { useRouter } from "next/router";

function AddStudent() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    class_id: "",
    section_id: "",
  });

  const [classes, setClasses] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchClasses() {
      setLoading(true);
      try {
        const res = await fetch("/api/classes");
        if (!res.ok) throw new Error("Failed to fetch classes");
        const data = await res.json();
        setClasses(Array.isArray(data) ? data : []);
      } catch (err) {
        setClasses([]);
      } finally {
        setLoading(false);
      }
    }
    fetchClasses();
  }, []);

  useEffect(() => {
    async function fetchSections() {
      if (!form.class_id) {
        setSections([]);
        return;
      }
      try {
        const res = await fetch(`/api/sections?class_id=${form.class_id}`);
        if (!res.ok) throw new Error("Failed to fetch sections");
        const data = await res.json();
        setSections(Array.isArray(data) ? data : []);
      } catch (err) {
        setSections([]);
      }
    }
    if (form.class_id) {
      fetchSections();
    }
  }, [form.class_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => {
      if (name === "class_id") {
        return { ...prev, class_id: value, section_id: "" };
      }
      return { ...prev, [name]: value };
    });
    setFormError("");
    setSuccess(false);
  };

  const validateForm = () => {
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.class_id ||
      !form.section_id
    ) {
      setFormError("All fields are required.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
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
        status: "Active", 
      };
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toSend),
      });
      if (!res.ok) {
        const data = await res.json();
        setFormError(data?.message || "Failed to add student.");
        setLoading(false);
        return;
      }
      setSuccess(true);
      setTimeout(() => {
        router.push("/student");
      }, 800);
    } catch (err) {
      setFormError("Unexpected error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Student</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full border p-2"
          value={form.name}
          onChange={handleChange}
          disabled={loading}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          className="w-full border p-2"
          value={form.phone}
          onChange={e => {
            const val = e.target.value;
            if (/^(\+)?[\d\s-]*$/.test(val)) {
              handleChange(e);
            }
          }}
          disabled={loading}
        />

        <select
          name="class_id"
          className="w-full border p-2"
          onChange={handleChange}
          value={form.class_id}
          disabled={loading || classes.length === 0}
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.class_id} value={c.class_id}>
              {c.class_name}
            </option>
          ))}
        </select>

        <select
          name="section_id"
          className="w-full border p-2"
          onChange={handleChange}
          value={form.section_id}
          disabled={loading || !form.class_id || sections.length === 0}
        >
          <option value="">Select Section</option>
          {sections.map((s) => (
            <option key={s.sec_id} value={s.sec_id}>
              {s.section_name}
            </option>
          ))}
        </select>

        {formError && (
          <div className="text-red-600">{formError}</div>
        )}

        {success && (
          <div className="text-green-600">Student added! Redirecting...</div>
        )}

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded w-full"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}
export default AddStudent;