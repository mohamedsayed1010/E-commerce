import React from "react";
import Slider from "react-slick";
import slider1 from './../../assets/images/slider-image-2.jpeg'
import slider2 from './../../assets/images/slider-image-3.jpeg'
import img1 from './../../assets/images/grocery-banner.png'
import img2 from './../../assets/images/grocery-banner-2.jpeg'

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay:true,
    autoplaySpeed:2000
  };
  return (
    <section className="py-7 mb-5">
        <div className="flex flex-wrap justify-center items-center">
            <div className="w-2/3">
                    <Slider {...settings}>
                            <div>
                                <img src={slider1} className="w-full h-[400px]" alt="img-slider-1" />
                            </div>
                            <div>
                                <img src={slider2} className="w-full h-[400px]" alt="img-slider-2" />
                            </div>
                     </Slider>
            </div>
            <div className="w-1/3">
            <img src={img1} className="w-full h-[200px]" alt="static-img" />
            <img src={img2} className="w-full h-[200px]" alt="static-img-2" />
            </div>
        </div>
    </section>
  );
}