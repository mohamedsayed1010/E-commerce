import { NavLink, useNavigate } from 'react-router-dom'
import logoImg from './../../assets/images/logo.svg'
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { cartContext } from '../../Context/CartContext';

export default function Navbar() {

  const { NumOfItems } = useContext(cartContext)
  const { token, setToken } = useContext(AuthContext)
  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)

  function Logout() {
    localStorage.removeItem('tkn')
    setToken(null)
    navigate('/login')
    setIsOpen(false)
  }

  return (
    <>
      <nav className="p-4 bg-gray-200 text-gray-500">
        <div className="container mx-auto">
          <div className="flex justify-between items-center flex-wrap">

            {/* Logo + Toggle */}
            <div className="flex justify-between items-center w-full md:w-auto">
              <img src={logoImg} alt="logo" className="w-[130px]" />

              {/* Toggle Button */}
              <button
                className="md:hidden text-3xl"
                onClick={() => setIsOpen(!isOpen)}
              >
                ☰
              </button>
            </div>

            {/* Menu */}
            <div
              className={`${
                isOpen ? "block" : "hidden"
              } w-full md:flex md:w-auto justify-between items-center flex-col md:flex-row`}
            >

              {/* Links */}
              <ul className="flex flex-col md:flex-row items-center">
                {token && (
                  <>
                    <li className="mx-4 my-2">
                      <NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
                    </li>

                    <li className="mx-4 my-2 relative">
                      <NavLink to="/cart" onClick={() => setIsOpen(false)}>
                        Cart
                        <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-4 -end-4">
                          {NumOfItems}
                        </div>
                      </NavLink>
                    </li>

                    <li className="mx-4 my-2">
                      <NavLink to="/allorders" onClick={() => setIsOpen(false)}>AllOrders</NavLink>
                    </li>

                    <li className="mx-4 my-2">
                      <NavLink to="/category" onClick={() => setIsOpen(false)}>Category</NavLink>
                    </li>

                    <li className="mx-4 my-2">
                      <NavLink to="/brands" onClick={() => setIsOpen(false)}>Brands</NavLink>
                    </li>
                  </>
                )}
              </ul>

              {/* Social + Auth */}
              <div className="flex flex-col md:flex-row items-center">

                {/* Social Icons */}
                <div className="my-2 md:my-0">
                  <i className="fa-brands fa-square-instagram ml-2"></i>
                  <i className="fa-brands fa-facebook ml-2"></i>
                  <i className="fa-brands fa-tiktok ml-2"></i>
                  <i className="fa-brands fa-twitter ml-2"></i>
                  <i className="fa-brands fa-linkedin ml-2"></i>
                  <i className="fa-brands fa-youtube ml-2"></i>
                </div>

                {/* Auth Buttons */}
                <ul className="flex flex-col md:flex-row items-center">
                  {token ? (
                    <li className="mx-4 my-2">
                      <button
                        onClick={Logout}
                        className="bg-green-600 p-2 rounded-md text-white hover:bg-green-700 duration-300"
                      >
                        Logout
                      </button>
                    </li>
                  ) : (
                    <>
                      <li className="mx-4 my-2">
                        <NavLink to="/login" onClick={() => setIsOpen(false)}>Login</NavLink>
                      </li>
                      <li className="mx-4 my-2">
                        <NavLink to="/register" onClick={() => setIsOpen(false)}>Register</NavLink>
                      </li>
                    </>
                  )}
                </ul>

              </div>
            </div>

          </div>
        </div>
      </nav>
    </>
  )
}
