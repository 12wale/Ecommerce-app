import { Link } from "react-router-dom";
import { useCart } from "../../store/store";

const Cart = () => {
  const { SelectedCart, deleteProduct, quantities, updateQuantity } = useCart();

  const handleQuantityChange = (id, change) => {
    updateQuantity(id, (quantities[id] || 1) + change);
  };

  const calculateTotal = (price, id) => {
    return price * (quantities[id] || 1);
  };

  // Mobile card view for each product
  const ProductCard = ({ product, index }) => (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center gap-4 mb-4">
        <span className="bg-amber-100 w-8 h-8 rounded-full flex items-center justify-center font-bold">
          {index + 1}
        </span>
        <div className="w-20 h-20">
          <img 
            src={product.thumbnail || product.image || 'https://via.placeholder.com/300'} 
            alt={product.title} 
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300';
            }}
          />
        </div>
      </div>
      <h3 className="font-medium text-gray-800 mb-2">{product.title}</h3>
      <p className="text-sm text-gray-600 mb-2">Category: {product.category}</p>
      <div className="flex justify-between items-center mb-4">
        <span className="font-medium">Price: ${product.price}</span>
        <span className="font-bold text-green-600">
          Total: ${calculateTotal(product.price, product.id).toFixed(2)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handleQuantityChange(product.id, -1)}
            className="bg-red-500 text-white w-8 h-8 rounded-lg hover:bg-red-600 transition-colors"
          >
            -
          </button>
          <span className="w-8 text-center font-medium">
            {quantities[product.id] || 1}
          </span>
          <button 
            onClick={() => handleQuantityChange(product.id, 1)}
            className="bg-green-500 text-white w-8 h-8 rounded-lg hover:bg-green-600 transition-colors"
          >
            +
          </button>
        </div>
        <button 
          onClick={() => deleteProduct(product.title)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className="px-3 py-4 mt-3.5 flex flex-col justify-center">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto bg-white shadow-xl rounded-lg">
        <table className="w-full min-w-[800px] text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-center p-3 px-5">No.</th>
              <th className="text-center p-3 px-5">Image</th>
              <th className="text-center p-3 px-5">Name</th>
              <th className="text-center p-3 px-5">Quantity</th>
              <th className="text-center p-3 px-5">Category</th>
              <th className="text-center p-3 px-5">Price</th>
              <th className="text-center p-3 px-5">Total</th>
              <th className="text-center p-3 px-5">Action</th>
            </tr>
          </thead>
          <tbody>
            {SelectedCart.length > 0 ? (
              SelectedCart.map((product, index) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="text-center p-3 px-5">{index + 1}</td>
                  <td className="text-center p-3 px-5">
                    <div className="w-20 h-20 mx-auto">
                      {product.image ? (
                        <img 
                          src={product.image}
                          alt={product.title} 
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                          No Image
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="text-center p-3 px-5">{product.title}</td>
                  <td className="text-center p-3 px-5">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleQuantityChange(product.id, -1)}
                        className="bg-red-500 text-white w-8 h-8 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">
                        {quantities[product.id] || 1}
                      </span>
                      <button 
                        onClick={() => handleQuantityChange(product.id, 1)}
                        className="bg-green-500 text-white w-8 h-8 rounded-lg hover:bg-green-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="text-center p-3 px-5">{product.category}</td>
                  <td className="text-center p-3 px-5 font-medium">${product.price}</td>
                  <td className="text-center p-3 px-5 font-bold text-green-600">
                    ${calculateTotal(product.price, product.id).toFixed(2)}
                  </td>
                  <td className="text-center p-3 px-5">
                    <button 
                      onClick={() => deleteProduct(product.title)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center p-8">
                  <div className="flex flex-col items-center gap-4">
                    <p className="text-xl font-medium text-gray-600">Your cart is empty</p>
                    <Link 
                      to="/" 
                      className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <i className='bx bx-home-alt text-xl'></i>
                      Return to Home
                    </Link>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid gap-4">
        {SelectedCart.length > 0 ? (
          SelectedCart.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))
        ) : (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-xl font-medium text-gray-600 mb-4">Your cart is empty</p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <i className='bx bx-home-alt text-xl'></i>
              Return to Home
            </Link>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      {SelectedCart.length > 0 && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-amber-100 p-4 rounded-xl text-center">
            <p className="text-gray-700 font-medium">Total Products</p>
            <p className="text-2xl font-bold text-amber-600">{SelectedCart.length}</p>
          </div>
          <div className="bg-amber-100 p-4 rounded-xl text-center">
            <p className="text-gray-700 font-medium">Total Price</p>
            <p className="text-2xl font-bold text-amber-600">
              ${SelectedCart.reduce((total, product) => 
                total + (product.price * (quantities[product.id] || 1)), 0).toFixed(2)}
            </p>
          </div>
          <div className="bg-amber-100 p-4 rounded-xl text-center">
            <p className="text-gray-700 font-medium">Total Quantity</p>
            <p className="text-2xl font-bold text-amber-600">
              {SelectedCart.reduce((total, product) => 
                total + (quantities[product.id] || 1), 0)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;