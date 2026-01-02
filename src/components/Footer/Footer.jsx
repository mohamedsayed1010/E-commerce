import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

export default function Footer() {

  const { token } = useContext(AuthContext);

  if (!token) return null;

  return (
    <footer className="bg-green-800 text-white mt-10">
      <div className="container mx-auto px-4 py-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">

          <div>
            <h3 className="text-lg font-bold mb-4">About Us</h3>
            <p className="text-gray-200 leading-relaxed">
              Your trusted online store for clothing, laptops, and daily essentials.
              Best quality, best price.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-200">
              <li className="hover:text-white cursor-pointer">Men Clothing</li>
              <li className="hover:text-white cursor-pointer">Women Clothing</li>
              <li className="hover:text-white cursor-pointer">Laptops</li>
              <li className="hover:text-white cursor-pointer">Accessories</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Help</h3>
            <ul className="space-y-2 text-gray-200">
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">Shipping</li>
              <li className="hover:text-white cursor-pointer">Returns</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4 text-2xl">
              <i className="fa-brands fa-facebook hover:text-gray-300 cursor-pointer"></i>
              <i className="fa-brands fa-instagram hover:text-gray-300 cursor-pointer"></i>
              <i className="fa-brands fa-twitter hover:text-gray-300 cursor-pointer"></i>
              <i className="fa-brands fa-linkedin hover:text-gray-300 cursor-pointer"></i>
            </div>
          </div>

        </div>

        <div className="border-t border-green-600 mt-8 pt-4 text-center text-sm text-gray-200">
          © {new Date().getFullYear()} FreshCart. By Mohamed Sayed.
        </div>

      </div>
    </footer>
  )
}
