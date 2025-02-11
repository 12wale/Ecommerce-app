import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import hero1 from './10.jpg'
import hero2 from './11.jpg'

// eslint-disable-next-line react/prop-types
const HeroCard = ({ img , sal , tit }) => {
  
  return (
    <div className='relative'>
      <img
        src={img}
        alt="hero banner"
        className='imgHero w-full h-[500px] object-cover'
        />
      <div className="detailsHero absolute top-1/2 left-10 transform -translate-y-1/2 text-white">
        <span className='text-lg uppercase tracking-wider p-1.5 bg-indigo-500 rounded-xl'>weekend discount</span>
        <h1 className='text-5xl font-bold my-4'>{tit}</h1>
        <span className='text-xl block mb-6'>From ${sal}</span>
        <Link to="/searching" className='bg-white text-black px-8 py-3 rounded-lg hover:bg-indigo-900 text-center hover:text-white cursor-pointer transition-all'>
          shop now
        </Link>
      </div>
    </div>
  )
}

import { Autoplay } from 'swiper/modules';
import { Link } from 'react-router';
const HeroComponent = () => {
  return (
    <Swiper
    spaceBetween={10}
    slidesPerView={1}
    onSwiper={(swiper) => console.log(swiper)}
    loop
    className='w-full'
    autoplay={{
      delay: 2500,
      disableOnInteraction: false,
    }}
    modules={[Autoplay]}
    >
      <SwiperSlide>
        <HeroCard img={hero1} tit={"FLAT 25% OFF VIRTUAL REALITY"} sal={"196.25"} />
      </SwiperSlide>
      <SwiperSlide>
        <HeroCard img={hero2} tit={"GAMING HAND"} sal={"200.23"} />
      </SwiperSlide>
    </Swiper>
  )
}

export default HeroComponent

