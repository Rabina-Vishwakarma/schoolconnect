import { useState } from "react";

const emptyForm = { name: "", email: "", phone: "", message: "" };

const fields = [
  { name: "name", label: "Parent name", type: "text" },
  { name: "email", label: "Email address", type: "email" },
  { name: "phone", label: "Phone number", type: "tel", pattern: "[0-9]{10}", title: "Enter a 10-digit phone number" },
];

function EnquiryForm({ schoolName, schoolId }) {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
        try{
          const res = await fetch(`${import.meta.env.VITE_API_URL}/api/enquiries`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, schoolId }),
          });
          if (!res.ok) throw new Error("Failed to send enquiry");
          setSent(true);
          setForm(emptyForm);
        }
        catch  {
          alert("Could not send your enquiry.");
        }
  };

  return (
    <form className="card school-card p-4" onSubmit={handleSubmit}>
      <h3 className="h5 mb-3">Send an admission enquiry</h3>
      {fields.map(({ label, ...input }) => (
        <label className="form-label" key={input.name}>
          {label}
          <input {...input} className="form-control mt-1" value={form[input.name]}
            onChange={handleChange} required />
        </label>
      ))}
      <label className="form-label">
        Message
        <textarea name="message" rows="3" className="form-control mt-1"
          value={form.message} onChange={handleChange} required />
      </label>
      <button type="submit" className="btn btn-brand">Send enquiry</button>
      {sent && (
        <p className="alert alert-success mt-3 mb-0" role="status">
          Enquiry for {schoolName} received.
        </p>
      )}
    </form>
  );
}

export default EnquiryForm;
