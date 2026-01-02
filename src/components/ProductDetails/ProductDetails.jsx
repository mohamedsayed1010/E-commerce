import { useQuery } from "@tanstack/react-query"
import axios from "axios";
import { useParams } from "react-router-dom"
import { FallingLines } from "react-loader-spinner";
import Category from './../Category/Category';
import { useContext } from "react";
import { cartContext } from "../../Context/CartContext";
import toast from "react-hot-toast";
import { useState } from "react";
import Slider from "react-slick";
import { Helmet } from "react-helmet";





export default function ProductDetails() {


    const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay:true,
    autoplaySpeed:2500
  };

  
  const [loading, setLoading] = useState(false)

  const {id} = useParams()
const{addToCart} = useContext(cartContext)


async function AddCart(){
  setLoading(true)
 const res = await addToCart(id)
      if(res.status == 'success'){
        toast.success(res.message)
        setLoading(false)
      }else{
        toast.error('error')
        setLoading(false)
      }
}


async function getProductsDetails(){

  return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
}


const { isLoading, data} = useQuery({
  queryKey: [`productDetails${id}`],
  queryFn: getProductsDetails,
});



if(isLoading){
 return  <div className="h-screen flex flex-wrap justify-center items-center bg-green-700">
      <FallingLines
  color="#fff"
  width="100"
  visible={true}
  ariaLabel="falling-circles-loading"
  />
    </div>
}


  return (
    
    <div className="container mx-auto">
            <Helmet>
                <meta charSet="utf-8" />
                <title>{data.data.data.title}</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
        <div className="flex flex-wrap justify-center items-center">
          <div className="w-full md:w-1/3 p-5">
            <div>
             <Slider {...settings}>
                  {data.data.data.images.map((image ,idx)=>    <img  key={idx} src={image} className="w-full" alt="" />)}
            </Slider>
            </div>
          </div>
          <div className="md:w-2/3 p-5">
              <div>
                <h1 className="text-3xl font-bold mb-3">{data.data.data.title}</h1>
                <p className="mb-3">{data.data.data.description}</p>
                <h3 className="mb-3 font-bold">{data.data.data.category.name}</h3>
                <div className="mb-3 flex flex-wrap justify-between items-center">
            <div>
              <h3>{data.data.data.price} EGP</h3>
            </div>
            <div>
              <i className="fa-solid fa-star text-yellow-500"></i> {data.data.data.ratingsAverage}
            </div>
          </div>

           <button
            type="button"
            className="w-full text-white bg-green-700 hover:bg-green-800 
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          onClick={AddCart}>
           {loading ==true ?<i className="fa-solid fa-spin fa-spinner text-white"></i> : 'Add To Cart'}
          </button>
              </div>
          </div>
        </div>
    </div>
  )
}
