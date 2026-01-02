import React, { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { cartContext } from "../../Context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Helmet } from "react-helmet";

export default function ShippingForm() {
  const { cartId, setNumOfItems, setProducts, setTotalPrice } = useContext(cartContext);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      shippingAddress: {
        details: "",
        phone: "",
        city: "",
      },
    },
    validationSchema: Yup.object({
      shippingAddress: Yup.object({
        details: Yup.string().required("Details are required"),
        phone: Yup.string()
          .matches(/^01[0125]\d{8}$/, "Enter valid Egyptian phone")
          .required("Phone is required"),
        city: Yup.string().required("City is required"),
      }),
    }),
    onSubmit: async function (values) {
      try {
        const { data } = await axios.post(
          `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
          values,
          {
            headers: {
              token: localStorage.getItem("tkn"),
            },
          }
        );

        toast.success("Order placed successfully 🎉");

        setProducts([]);
        setNumOfItems(0);
        setTotalPrice(0);

        setTimeout(() => navigate("/allorders"), 1000);
      } catch (err) {
        toast.error("Failed to place order ❌");
        console.log(err);
      }
    },
  });

  async function handleOnlinePayment() {
    if (!formik.values.shippingAddress.details || !formik.values.shippingAddress.phone || !formik.values.shippingAddress.city) {
      toast.error("Please fill in all shipping details first ❌");
      return;
    }

    try {
      const { data } = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:5173`,
        {
          shippingAddress: formik.values.shippingAddress,
        },
        {
          headers: {
            token: localStorage.getItem("tkn"),
          },
        }
      );

      window.location.href = data.session.url;
    } catch (err) {
      toast.error("Failed to start online payment ❌");
      console.log(err);
    }
  }

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="container py-10 md:w-[60%] mx-auto"
    >
                  <Helmet>
                <meta charSet="utf-8" />
                <title>Payment</title>
                <link rel="canonical" href="http://mysite.com/example" />
            </Helmet>
      {/* Details */}
      <div className="relative z-0 w-full mb-5 group">
        <input
          type="text"
          name="shippingAddress.details"
          id="details"
          onChange={formik.handleChange}
          value={formik.values.shippingAddress.details}
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
          border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
          dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
          focus:ring-0 focus:border-green-600 peer"
        />
        <label
          htmlFor="details"
          className="peer-focus:font-bold absolute text-lg text-gray-500 
          dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
          -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
          rtl:peer-focus:left-auto peer-focus:text-green-600 
          peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
          peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
          peer-focus:-translate-y-6"
        >
          Details :
        </label>
        {formik.errors.shippingAddress?.details && (
          <p className="text-red-500 text-sm mt-1">
            {formik.errors.shippingAddress.details}
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="relative z-0 w-full mb-5 group">
        <input
          type="tel"
          name="shippingAddress.phone"
          id="phone"
          onChange={formik.handleChange}
          value={formik.values.shippingAddress.phone}
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
          border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
          dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
          focus:ring-0 focus:border-green-600 peer"
        />
        <label
          htmlFor="phone"
          className="peer-focus:font-bold absolute text-lg text-gray-500 
          dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
          -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
          rtl:peer-focus:left-auto peer-focus:text-green-600 
          peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
          peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
          peer-focus:-translate-y-6"
        >
          Phone :
        </label>
        {formik.errors.shippingAddress?.phone && (
          <p className="text-red-500 text-sm mt-1">
            {formik.errors.shippingAddress.phone}
          </p>
        )}
      </div>

      {/* City */}
      <div className="relative z-0 w-full mb-5 group">
        <input
          type="text"
          name="shippingAddress.city"
          id="city"
          onChange={formik.handleChange}
          value={formik.values.shippingAddress.city}
          className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
          border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
          dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
          focus:ring-0 focus:border-green-600 peer"
        />
        <label
          htmlFor="city"
          className="peer-focus:font-bold absolute text-lg text-gray-500 
          dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
          -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
          rtl:peer-focus:left-auto peer-focus:text-green-600 
          peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
          peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
          peer-focus:-translate-y-6"
        >
          City :
        </label>
        {formik.errors.shippingAddress?.city && (
          <p className="text-red-500 text-sm mt-1">
            {formik.errors.shippingAddress.city}
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          className="text-white bg-green-700 hover:bg-green-800 
          focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
          rounded-lg text-sm px-5 py-2.5 text-center mt-3
          dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
        >
          Cash Payment
        </button>

        <button
          type="button"
          onClick={handleOnlinePayment}
          className="text-white bg-blue-700 hover:bg-blue-800 
          focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium 
          rounded-lg text-sm px-5 py-2.5 text-center mt-3
          dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          Online Payment
        </button>
      </div>
    </form>
  );
}
