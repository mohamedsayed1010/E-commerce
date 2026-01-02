import axios from "axios"
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet";
import toast from "react-hot-toast"
import { FallingLines } from "react-loader-spinner"; 

export default function Brands() {
  const [brands, setBrands] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function getBrands() {
    try {
      setIsLoading(true)
      
  
      const { data: page1 } = await axios.get('https://ecommerce.routemisr.com/api/v1/brands?page=1')
      
      let allBrands = [...page1.data]

      if (page1.metadata?.nextPage) {
        const { data: page2 } = await axios.get(`https://ecommerce.routemisr.com/api/v1/brands?page=${page1.metadata.nextPage}`)
        allBrands = [...allBrands, ...page2.data]
      }
        setIsLoading(false)
      setBrands(allBrands)
      toast.success(' All brands loaded successfully!')
    } catch (error) {
      toast.error('Failed to load brands')
      setIsLoading(false)
    } 
  }

  useEffect(() => {
    getBrands()
  }, [])

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center bg-green-700">
        <FallingLines
          color="#fff"
          width="100"
          visible={true}
          ariaLabel="falling-circles-loading"
        />
      </div>
    )
  }

  return (
    <div className="md:container mx-auto py-7">
                  <Helmet>
                <meta charSet="utf-8" />
                <title>Brands</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
      <h1 className="font-semibold text-center text-4xl text-green-600 mb-6">All Brands</h1>

      <div className="flex flex-wrap justify-center items-center py-7">
        {brands.map((brand, idx) => (
          <div key={idx} className="w-full sm:w-1/2 md:w-1/4 p-4">
            <div
              className="
                p-4 
                border-2 border-gray-200 
                rounded-xl 
                bg-white 
                transition 
                duration-300 
                hover:shadow-lg 
                hover:shadow-green-500/70
              "
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="w-48 h-48 object-contain mx-auto mb-3"
              />
              <h4 className="text-center text-lg font-semibold text-gray-700">
                {brand.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
