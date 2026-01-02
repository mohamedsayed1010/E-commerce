import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useEffect, useState } from "react";
import { FallingLines } from "react-loader-spinner"; 
import SimpleSlider from "../SimpleSlider/SimpleSlider";
import CategorySlider from "../CategorySlider/CategorySlider";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { cartContext } from "../../Context/CartContext";
import toast from "react-hot-toast";




export default function Home() {


  const{addToCart} = useContext(cartContext)


async function AddCart(id){

 const res = await addToCart(id)
      if(res.status == 'success'){
        toast.success(res.message)

      }else{
        toast.error('error')
      
      }
}


async function getAllProducts(){


  return await axios.get('https://ecommerce.routemisr.com/api/v1/products')
   

}



const { isLoading, error, data, isFetching } = useQuery({
  queryKey: ['products'],
  queryFn: getAllProducts,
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
    <>


    <div className="md:container mx-auto">
      

      <SimpleSlider />
      <CategorySlider/>
      <div className="flex flex-wrap justify-center items-center">
        {data?.data.data.map(function(product , idx){return <div key={idx} className="w-full sm:w-1/2 md:w-1/4 lg:w-1/6 p-4">
            <div className="bg-slate-100 p-3">
        <Link to={`/productDetails/${product.id}`}>
          <img src={product.imageCover} className="w-full" alt={product.title}/>
          <h2 className="mt-3 text-green-600">{product.category.name}</h2>
          <h3 className="mt-3">{product.title.split(" ").splice(0,2).join(" ")}</h3>
          <div className="mt-3 flex flex-wrap justify-between items-center">
            <div>
              <h3>{product.price} EGP</h3>
            </div>
            <div>
              <i className="fa-solid fa-star text-yellow-500"></i>{product.ratingsAverage}
            </div>
          </div>
          </Link>
                <button
            type="button" onClick={()=>{
              AddCart(product.id)
            }}
            className="w-full text-white bg-green-700 hover:bg-green-800 
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 mt-3 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          > Add To Cart
          </button>
        </div>
        </div>

        })}
      </div>
    </div>
    </>
  )
}
