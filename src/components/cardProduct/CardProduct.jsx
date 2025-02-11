import { Link } from "react-router-dom"
import { useCart, useFavoritesStore } from "../../store/store"


// eslint-disable-next-line react/prop-types
const CardProduct = ({ img, price, name, category, isFavour = true , id }) => {
  const { favour, removeFavour } = useFavoritesStore()
  const {selectProduct} = useCart()

  const handleFavourClick = () => {
    const productData = {
      id: id,
      title: name,
      image: img,
      thumbnail: img,
      price: price,
      category: category,
      description: '',
    }
    favour(productData)
  }

  const handleAddToCart = () => {
    const productData = {
      id: id,
      title: name,
      image: img,
      thumbnail: img,
      price: price,
      category: category,
      quantity: 1,
      description: '',
    }
    selectProduct(productData)
  }

  const handleRemoveFavour = () => {
    removeFavour(name)
  }


  return (
    <div className='group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden max-w-sm min-h-[550px] border border-gray-100'>
      {/* Image Container with gradient overlay */}
      <div className="relative h-80 overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-10"/>
        <img
          src={img || 'https://via.placeholder.com/300'}
          alt={name}
          className='w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 p-4'
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300';
          }}
        />
        {/* Category Badge */}
        <span className='absolute top-6 left-6 bg-white/90 text-gray-800 px-4 py-1.5 rounded-full text-sm font-semibold shadow-md z-20'>
          {category}
        </span>
        {/* Favorite Button */}
        {isFavour ? (
          <button 
            onClick={handleFavourClick}
            className='absolute top-6 right-6 bg-white/90 hover:bg-red-500 text-red-500 hover:text-white p-2.5 rounded-full transition-all duration-300 shadow-md z-20 group/fav'
          >
            <i className='bx bxs-heart text-2xl group-hover/fav:scale-110 transition-transform'></i>
          </button>
        ) : (
          <button 
            onClick={handleRemoveFavour}
            className='absolute top-6 right-6 bg-red-500/90 hover:bg-red-600 text-white p-2.5 rounded-full transition-colors shadow-md z-20'
          >
            <i className='bx bx-x text-2xl'></i>
          </button>
        )}
      </div>

      {/* Content Container */}
      <div className="p-6 space-y-6">
        {/* Title and Price */}
        <div className="space-y-3">
          <h3 className='text-xl font-bold text-gray-800 line-clamp-2 min-h-[56px]'>
            {name}
          </h3>
          <div className="flex items-center justify-between">
            <span className='text-3xl font-bold text-amber-500'>
              ${price}
            </span>
            <div className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              In Stock
            </div>
          </div>
        </div>

        {/* Buttons Container */}
        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={handleAddToCart}
            className='w-full bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-semibold shadow-sm hover:shadow-md'
          >
            <i className='bx bx-cart-add text-2xl'></i>
            Add to Cart
          </button>
          <Link 
            to={`/show_product/${id}`}
            className='w-full bg-gray-800 text-white py-3 px-4 rounded-xl hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 font-semibold shadow-sm hover:shadow-md'
          >
            <i className='bx bx-show text-2xl'></i>
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CardProduct
