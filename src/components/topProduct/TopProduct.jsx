import top1 from '../../assets/top1.jpg'
import top11 from '../../assets/top11.jpg'
import top2 from '../../assets/top2.jpg'
import top22 from '../../assets/top22.jpg'
import top3 from '../../assets/top3.jpg'
import top33 from '../../assets/top33.jpg'
import top4 from '../../assets/top4.jpg'
import top44 from '../../assets/top44.jpg'
import top5 from '../../assets/top5.jpg'
import top55 from '../../assets/top55.jpg'
import top6 from '../../assets/top6.jpg'
import top66 from '../../assets/top66.jpg'
import top7 from '../../assets/top7.jpg'
import top77 from '../../assets/top77.jpg'
import top8 from '../../assets/top8.jpg'
import top88 from '../../assets/top88.jpg'
import top9 from '../../assets/top9.jpg'
import top99 from '../../assets/top99.jpg'
import top10 from '../../assets/top10.jpg'
import top100 from '../../assets/top100.jpg'
import { Link } from 'react-router'
import { useState } from 'react'
// eslint-disable-next-line react/prop-types
const CardTop = ({firstImg , secondImg}) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className='w-64 rounded-2xl border border-gray-300 p-1.5 flex flex-col justify-center gap-1.5'
    >
      <div className="imgT rounded-2xl w-full ">
        <img
          src={isHovered ? secondImg : firstImg}
          alt="top product"
          className='w-full h-48 object-cover rounded-2xl'
        />
      </div>
      <div className="ranks text-center flex gap-2.5 justify-center">
        <i className='bx bxs-star text-2xl' style={{ color: "#df880d" }}></i>
        <i className='bx bxs-star text-2xl' style={{ color: "#df880d" }}></i>
        <i className='bx bxs-star text-2xl' style={{ color: "#df880d" }}></i>
        <i className='bx bxs-star-half text-2xl' style={{ color: "#df880d" }}></i>
      </div>
      <Link to="/searching" 
      className='rounded-xl bg-blue-800 p-4 text-white hover:opacity-90 transition-opacity cursor-pointer text-center'>
        shop now
      </Link>
    </div>
  )
}

const TopProduct = () => {
  return (
    <div className="px-5 py-8 flex flex-wrap justify-center gap-10">
      <CardTop firstImg={top1} secondImg={top11} />
      <CardTop firstImg={top2} secondImg={top22} />
      <CardTop firstImg={top3} secondImg={top33} />
      <CardTop firstImg={top4} secondImg={top44} />
      <CardTop firstImg={top5} secondImg={top55} />
      <CardTop firstImg={top6} secondImg={top66} />
      <CardTop firstImg={top7} secondImg={top77} />
      <CardTop firstImg={top8} secondImg={top88} />
      <CardTop firstImg={top9} secondImg={top99} />
      <CardTop firstImg={top10} secondImg={top100} />
    </div>
  )
}

export default TopProduct
