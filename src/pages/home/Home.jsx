/*import { useEffect } from "react";
import { useGetProduct } from "../../store/store"
import CardProduct from "../../components/cardProduct/CardProduct";*/
import banner1 from "../../assets/banner1.png"
import banner2 from "../../assets/banner2.png"
import banner3 from "../../assets/banner3.png"
import HeroComponent from '../../components/heroComponent/HeroComponent'
import Slider from '../../components/slider/Slider'
import TopProduct from '../../components/topProduct/TopProduct'


const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full">
        <HeroComponent />
      </section>

      {/* Best Seller Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <Slider title={"Best seller"} />
      </section>

      {/* Top Products Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <div className="py-8">
          <h2 className='text-2xl sm:text-3xl md:text-4xl font-bold italic bg-amber-600 w-fit p-2 rounded-2xl'>
            top <span className='text-fuchsia-600'>10</span>
          </h2>
          <TopProduct />
        </div>
      </section>

      {/* Advertisement Banners Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <img
              src={banner1}
              alt="banner1"
              className="w-full object-cover hover:opacity-70 transition duration-300"
            />
            <img
              src={banner2}
              alt="banner2"
              className="w-full object-cover hover:opacity-70 transition duration-300"
            />
          </div>
          <img
            src={banner3}
            alt="banner3"
            className="w-full object-cover hover:opacity-70 transition duration-300"
          />
        </div>
      </section>

      {/* All Types Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8">
        <Slider title={"from all types"} />
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-500 mb-4">Why Choose Us?</h2>
          <hr className="mb-8" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="flex gap-4">
              <i className='bx bx-world text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">Worldwide Shipping</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4">
              <i className='bx bx-wallet text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">Money Back Guarantee</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-4">
              <i className='bx bxs-truck text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">Rush Delivery Option</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="flex gap-4">
              <i className='bx bxs-user-voice text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">24/7 Customer Service</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="flex gap-4">
              <i className='bx bx-medal text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">Top Quality Products</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="flex gap-4">
              <i className='bx bx-conversation text-blue-300 text-4xl sm:text-6xl'></i>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl sm:text-2xl">Live Chat Assistance</h3>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Lorem ipsum dolor sit amet, consectetur adipisicing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
{/*const { Products, getData } = useGetProduct();
  useEffect( ()=>{
    console.log("useEffect running"); // Debugging
    getData();
  },[getData])
    console.log(Products);
  return (
    <div>
      
      {Products.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-1.5">
        {Products.map((product) => (
          <CardProduct 
          key={product.id} 
          img={product.image} 
          name={product.title} 
          price={product.price} 
          category={product.category} />
          ))}
        </div>
      ) : (
        <p>Loading products...</p>
      )}
    </div>
  )*/}
export default Home
