import { useEffect, useState } from "react"
import CardProduct from "../../components/cardProduct/CardProduct"
import { useProductStore } from "../../store/store";

const Searching = () => {
  const [placeholder, setPlaceholder] = useState("Search products...");
  const [type, setType] = useState("name");
  const [searchInput, setSearchInput] = useState("");
  const { Products, getData } = useProductStore();

  useEffect(() => {
    getData();
  }, [getData]);

  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  const searchMode = () => {
    let filteredProducts = Products;

    if (searchInput.trim()) {
      if (type === "name") {
        filteredProducts = Products.filter(product =>
          product.title.toLowerCase().includes(searchInput.toLowerCase())
        );
      } else if (type === "category") {
        filteredProducts = Products.filter(product =>
          product.category.toLowerCase().includes(searchInput.toLowerCase())
        );
      }
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <CardProduct
              key={product.id}
              id={product.id}
              img={product.thumbnail || product.image}
              name={product.title}
              price={product.price}
              category={product.category}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <p className="text-2xl text-gray-600">No products found...</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Search Box */}
        <div className="relative">
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            placeholder={placeholder}
            className="w-full h-12 pl-4 pr-16 rounded-lg border border-gray-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all"
          />
          <button className="absolute right-0 top-0 h-full w-16 flex items-center justify-center bg-amber-500 text-white rounded-r-lg hover:bg-amber-600 transition-colors">
            <i className='bx bx-search text-2xl'></i>
          </button>
        </div>

        {/* Search Type Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={() => {
              setType("name");
              setPlaceholder("Search by name...");
            }}
            className={`px-6 py-2 rounded-lg text-lg font-medium transition-colors ${
              type === "name"
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Name
          </button>
          <button
            onClick={() => {
              setType("category");
              setPlaceholder("Search by category...");
            }}
            className={`px-6 py-2 rounded-lg text-lg font-medium transition-colors ${
              type === "category"
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Category
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mt-10">
        {searchMode()}
      </div>
    </div>
  )
}

export default Searching
