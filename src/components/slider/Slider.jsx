import { SwiperSlide, Swiper } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import CardProduct from "../cardProduct/CardProduct";
import { useProductStore } from "../../store/store";
import { useEffect } from "react";
// eslint-disable-next-line react/prop-types
const Slider = ({ title }) => {
  const { limitProducts, getLimitData } = useProductStore();
  useEffect(() => {
    getLimitData();
  }, [getLimitData])

  return (
    <div className="px-5 py-8">
      <h2 className="text-3xl font-bold italic bg-amber-600 w-fit p-2 rounded-2xl mb-8">{title}</h2>
      {limitProducts.length > 0 ? (
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          navigation
          pagination={{ clickable: true }}
          loop
          breakpoints={{
            // when window width is >= 320px
            320: {
              slidesPerView: 1,
              spaceBetween: 20
            },
            // when window width is >= 480px
            480: {
              slidesPerView: 1,
              spaceBetween: 20
            },
            // when window width is >= 768px
            768: {
              slidesPerView: 2,
              spaceBetween: 25
            },
            // when window width is >= 1024px
            1024: {
              slidesPerView: 4,
              spaceBetween: 30
            }
          }}
          className='w-full py-10 px-4 md:px-8 lg:px-16 cursor-grab'
        >
          {limitProducts.map((limPro) => (
            <SwiperSlide key={limPro.id} className="flex justify-center px-2">
              <CardProduct
                name={limPro.title.slice(0, 30)}
                img={limPro.thumbnail || limPro.image}
                category={limPro.category}
                price={limPro.price}
                id={limPro.id}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="text-center py-10">
          <p>Loading products...</p>
        </div>
      )}
    </div>
  )
}

export default Slider
