import { useContext } from 'react'
import { cartContext } from '../../Context/CartContext'
import { FallingLines } from 'react-loader-spinner'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet'


export default function Cart() {

 const {products,totalPrice,load,updateCount ,removeItem,clearCart} = useContext(cartContext)

 if(load == true){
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
    <div className="container mx-auto p-5 mt-5 bg-slate-100">
                  <Helmet>
                <meta charSet="utf-8" />
                <title>Cart</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
      <h1 className=" font-semibold text-2xl mb-3">Shop Cart :</h1>
      <h3 className="text-green-600 font-semibold">Total Cart Price : {totalPrice} EGP</h3>
          <button
            type="button" onClick={clearCart}
            className=" text-white bg-red-700 hover:bg-red-800 
             focus:ring-4 focus:outline-none focus:ring-red-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 text-center mt-3
            dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800">Clear Cart
          </button>
           <Link to={'/payment'}
            className=" text-white bg-green-700 hover:bg-green-800 mx-3
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 text-center mt-3
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">Payment
          </Link>
      <div className="parent mt-3">
        {products?.map(function(item, idx){
          return     <div key={idx} className="flex flex-wrap justify-center items-center pb-3 border-b-[2px] border-slate-300">
           <div className="w-1/6 p-4">
              <div>
                <img src={item.product.imageCover} className='w-full' alt="" />
              </div>
           </div>
           <div className="w-4/6 p-4">
                <h2 className='text-3xl font-semibold'>{item.product.title}</h2>
                <h3 className='my-3 text-green-600 '>price : {item.price}</h3>

                           <button
            type="button" onClick={()=>removeItem(item.product.id )}
            className=" text-black bg-slate-100  focus:ring-green-300 font-medium 
            rounded-lg text-sm   py-2.5 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">

            <i className="fa-solid fa-trash-can text-green-600"></i> Remove
          </button>
           </div>
           <div className="w-1/6 p-4">
                <div className="flex flex-wrap justify-center items-center">
                           <button
            type="button" onClick={()=>updateCount(item.product.id , item.count+1)}
            className=" text-white bg-green-700 hover:bg-green-800 
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"> +
          </button>
          <h3 className='mx-2'>{item.count}</h3>
           <button
            type="button" onClick={()=>updateCount(item.product.id , item.count-1)}
            className=" text-white bg-green-700 hover:bg-green-800 
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm  px-5 py-2.5 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"> -
          </button>
                </div>
           </div>
        </div>
        })}
    
      </div>
    </div>
  )
}
