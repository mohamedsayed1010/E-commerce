import axios from "axios"
import { createContext , useContext, useEffect, useState } from "react"
import { AuthContext } from './AuthContext';

export const cartContext = createContext()


export default function CartContextProvider({children}) {

 const {token} =useContext(AuthContext)
    const [products, setProducts] = useState(null)
    const [NumOfItems, setNumOfItems] = useState(0)
    const [totalPrice, setTotalPrice] = useState(0)
    const [load, setLoad] = useState(false)
    const [cartId, setCartId] = useState(null)  

   async function addToCart(id){
        try{
            
            const {data} = await axios.post('https://ecommerce.routemisr.com/api/v1/cart',
                {
                    productId: id
                },
                {
                    headers:{
                        token:localStorage.getItem('tkn')
                    }
                }
            )

                    getUserCart()
            return data
        }
        catch(err){
                console.log(err)
        }
    }

   async function getUserCart(){
    setLoad(true)
        try {
                const {data} = await axios.get('https://ecommerce.routemisr.com/api/v1/cart', {
                    headers:{
                        token:localStorage.getItem('tkn')
                    }
                })
            setNumOfItems(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalPrice(data.data.totalCartPrice)
            setLoad(false)

            setCartId(data?.data?._id)
            
        } catch (error) {
            console.log(error , 'getAllCart context')
            setLoad(false)
        }
    }

    async function updateCount(id , count){
        try {

            const {data} = await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    count:count
}, {
    headers:{
        token:localStorage.getItem('tkn')
    }
})

            setNumOfItems(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalPrice(data.data.totalCartPrice)
            
        } catch (error) {
            console.log(error , 'error from updateCount ');
            
        }
    }

    async function removeItem(id) {
        try {
            const {data} = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
                headers:{
                    token:localStorage.getItem('tkn')
                }
            })
            setNumOfItems(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalPrice(data.data.totalCartPrice)

        } catch (error) {
            console.log(error , ' error from removeItem')
        }
    }
    async function clearCart() {
        try {
            const {data} = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart`,{
                headers:{
                    token:localStorage.getItem('tkn')
                }
            })
            setNumOfItems(0)
            setProducts([])
            setTotalPrice(0)

        } catch (error) {
            console.log(error , ' error from clearCart')
        }
    }

    useEffect(function(){
        if(token !== null){
            getUserCart()
        }
    }, [token])

  return (
    <cartContext.Provider value={
        {addToCart ,
            products, NumOfItems, totalPrice ,load, updateCount, removeItem, clearCart, cartId,setNumOfItems,setProducts,setTotalPrice
        }
    }>
        {children}
    </cartContext.Provider >
  )
}
