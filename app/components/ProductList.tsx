export default function ProductList({ products, onDelete, onEdit }: any) {
  if (products.length === 0)
    return <p className="text-center">No products found</p>;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {products.map((p: any) => (
        <div key={p.id} className="bg-white p-4 rounded shadow">
          {p.image && (
            <img src={p.image} className="h-40 w-full object-cover rounded" />
          )}

          <h2 className="font-bold text-lg mt-2 text-black">{p.name}</h2>
          <p className="text-blue-500 font-semibold">Rs. {p.price}</p>
          <p className="text-sm text-gray-600">{p.description}</p>

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => onEdit(p)}
              className="flex-1 bg-gray-600 px-2 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(p.id)}
              className="flex-1 bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
