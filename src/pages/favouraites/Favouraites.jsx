import CardProduct from "../../components/cardProduct/CardProduct"
import { useFavoritesStore } from "../../store/store"

const Favouraites = () => {
  const { SelectedFav } = useFavoritesStore();

  // Group products by category
  const groupedProducts = SelectedFav.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-10 mt-4 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-4xl self-center bg-amber-600 p-3 text-white rounded">
        Your Favorite Products
      </h1>

      {SelectedFav.length > 0 ? (
        <div className="fav space-y-12">
          {Object.entries(groupedProducts).map(([category, products]) => (
            <div key={category} className="category-section">
              <h2 className="text-2xl sm:text-3xl mb-4 font-bold capitalize">
                {category}
              </h2>
              <hr className="mb-6" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 justify-items-center">
                {products.map((product, index) => (
                  <CardProduct
                    key={`${category}-${index}`}
                    img={product.image}
                    price={product.price}
                    name={product.title}
                    category={product.category}
                    isFavour={false}
                    id={product.id}
                  />
                ))}
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-xl text-gray-600">No favorites added yet</p>
        </div>
      )}
    </div>
  )
}

export default Favouraites
