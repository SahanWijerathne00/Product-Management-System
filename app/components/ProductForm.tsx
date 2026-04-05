"use client";

import { useEffect, useState } from "react";

export default function ProductForm({ onSubmit, editing }: any) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.price) {
      alert("Name and Price required!");
      return;
    }

    onSubmit(form);
    setForm({ name: "", price: "", description: "", image: "" });
  };

  const inputStyles =
    "w-full p-2.5 border border-slate-200 rounded-lg bg-slate-50 text-black font-medium text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm border border-slate-100 space-y-4"
    >
      <div>
        <label className="block mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Product Name
        </label>
        <input
          className={inputStyles}
          placeholder="e.g. shoes"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Price (Rs.)
        </label>
        <input
          type="number"
          className={inputStyles}
          placeholder="0.00"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Description
        </label>
        <textarea
          rows={3}
          className={inputStyles}
          placeholder="Describe the features..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div>
        <label className="block mb-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
          Image URL
        </label>
        <input
          className={inputStyles}
          placeholder="https://example.com/image.jpg"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg shadow-sm transition-colors duration-200 mt-2"
      >
        {editing ? "Save Changes" : "Add Product"}
      </button>
    </form>
  );
}
