import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useGetProduct, useCart } from "../../store/store";
import Slider from "../../components/slider/Slider";

const ShowProduct = () => {
    const { id } = useParams();
    const { products, getData } = useGetProduct();
    const { selectProduct } = useCart();

    useEffect(() => {
        getData();
    }, [getData]);

    const product = products.find(product => product.id === parseInt(id));

    if (!product) {
        return (
            <div className="container mx-auto p-8 text-center">
                <div className="text-2xl p-8">Loading...</div>
                <Link 
                    to="/"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    <i className='bx bx-home-alt text-xl'></i>
                    Return to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold mb-6">{product.title}</h1>
                <div className="flex flex-col justify-center items-center md:flex-row gap-8">
                    <div className="w-full md:w-1/2">
                        <img 
                            src={product.thumbnail || product.image || 'https://via.placeholder.com/300'} 
                            alt={product.title} 
                            className="w-full h-auto object-contain rounded-lg"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/300';
                            }}
                        />
                        {/* Additional Images */}
                        {product.images && (
                            <div className="grid grid-cols-4 gap-2 mt-4">
                                {product.images.map((img, index) => (
                                    <img 
                                        key={index}
                                        src={img}
                                        alt={`${product.title} - ${index + 1}`}
                                        className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/300';
                                        }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="w-full md:w-1/2">
                        <p className="text-gray-600 mb-4">{product.description}</p>
                        <div className="space-y-4">
                            <p className="text-2xl font-bold text-green-600">${product.price}</p>
                            <p className="text-lg text-gray-500">Category: {product.category}</p>
                            <p className="text-lg text-gray-500">Brand: {product.brand}</p>
                            <p className="text-lg text-gray-500">Rating: {product.rating}/5</p>
                            <div className="flex gap-4">
                                <button 
                                    onClick={() => selectProduct(product)} 
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                                >
                                    <i className='bx bx-cart-add text-xl'></i>
                                    Add to Cart
                                </button>
                                <Link 
                                    to="/"
                                    className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-colors flex items-center gap-2"
                                >
                                    <i className='bx bx-home-alt text-xl'></i>
                                    Back to Home
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-16">
                <Slider title="Related Products"/>
            </div>
        </div>
    );
};

export default ShowProduct;
