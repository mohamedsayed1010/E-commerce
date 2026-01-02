import axios from "axios"
import { useEffect, useState } from "react"
import { Helmet } from "react-helmet";
import toast from "react-hot-toast"
import { FallingLines } from "react-loader-spinner"; 

export default function Category() {
  const [category, setCategory] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function getAllCategories() {
    try {

      setIsLoading(true)
      
      const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories')
      
      setCategory(data.data)
      toast.success(' All category loaded successfully!')
    } catch (error) {
      toast.error(' Failed to load category')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getAllCategories()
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
    <div className="md:container mx-auto py-5">
                  <Helmet>
                <meta charSet="utf-8" />
                <title>Category</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
      <div className="flex flex-wrap justify-center items-center py-7">
        {category.map((category, idx) => (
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
                src={category.image}
                alt={category.name}
                className="w-full h-[400px]"
              />
              <h4 className="text-center text-lg font-semibold text-gray-700">
                {category.name}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
