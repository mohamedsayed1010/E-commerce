import React from 'react'
import Slider from "react-slick";
import { useQuery } from "@tanstack/react-query";
import axios from 'axios';



export default function CategorySlider() {

  async function getAllCategories(){
        return await axios.get('https://ecommerce.routemisr.com/api/v1/categories')
    }

    const {data} = useQuery({
  queryKey: ['categories'],
  queryFn: getAllCategories,
});
 var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    autoplay:true,
    autoplaySpeed:2000
  };
  return ( 
    <div className='py-7'>
           <Slider {...settings}>
            {data?.data.data.map(function(item , idx){
  return (
    <div key={idx}>
      <img src={item.image} className='w-full h-[200px]' alt={item.name} />
      <h3 className='text-green-600 font-bold'>{item.name}</h3>
    </div>
  );
})}

           </Slider>
    </div>
  );
}