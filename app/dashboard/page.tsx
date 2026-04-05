"use client";

import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import { getProducts, saveProducts } from "../utils/localStorage";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [editing, setEditing] = useState<any | null>(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const addOrUpdateProduct = (product: any) => {
    let updated;
    if (editing) {
      updated = products.map((p) => (p.id === product.id ? product : p));
      toast.success("Product updated!");
      setEditing(null);
    } else {
      updated = [...products, { ...product, id: Date.now() }];
      toast.success("Product added!");
    }
    setProducts(updated);
    saveProducts(updated);
    setShowForm(false);
  };

  const deleteProduct = (id: number) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (isConfirmed) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      saveProducts(updated);
      toast.success("Product deleted successfully!");
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-50/50">
      <main className="p-6 max-w-6xl mx-auto space-y-8">
        <Toaster position="top-right" />

        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Product Manager Dashboard
            </h1>
          </div>

          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-all active:scale-95"
          >
            + Add Product
          </button>
        </header>

        {/* Search Bar Area */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-slate-400">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Search products by name..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 text-black font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Product List Content */}
        <div className="bg-white/50 rounded-3xl p-2">
          <ProductList
            products={filtered}
            onDelete={deleteProduct}
            onEdit={(product: any) => {
              setEditing(product);
              setShowForm(true);
            }}
          />
        </div>

        {/* MODAL OVERLAY */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            />

            {/* Modal Box */}
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative z-10 overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-xl font-bold text-slate-800">
                  {editing ? "Edit Product" : "New Product"}
                </h2>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                  }}
                  className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="p-6">
                <ProductForm
                  onSubmit={(product: any) => addOrUpdateProduct(product)}
                  editing={editing}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
