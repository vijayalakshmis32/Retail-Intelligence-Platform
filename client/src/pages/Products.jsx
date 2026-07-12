function Products() {
  return (
    <div className="p-8">
       <h1 className="text-3xl font-bold">
        Products
        </h1>
    
       <div className="flex items-center gap-4 mt-6">
  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
    + Add Product
  </button>

  <input
    type="text"
    placeholder="Search products..."
    className="border rounded-lg px-4 py-2 w-72 outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
</div>
  );
}

export default Products;