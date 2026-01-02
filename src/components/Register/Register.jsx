import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";

export default function Register() {

  const navigate = useNavigate()

const [isLoading, setisLoading] = useState(false)

  async function signup(values) {
   try{
    setisLoading(true)
     const {data} = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",  values);
    toast.success(data.message)

    navigate('/login')
   }catch(e){
    toast.error(e.response.data.message)
    setisLoading(false)
   }
  }

  const validYup = Yup.object().shape({
    name: Yup.string()
      .required("name is required")
      .min(3, "min chars 3")
      .max(20, "max chars 20"),
    email: Yup.string()
      .required("email is required")
      .email("enter valid email"),
    password: Yup.string()
      .required("password is required")
      .matches(
        /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
        "password must contain number and char"
      ),
    rePassword: Yup.string()
      .required("re Password is required")
      .oneOf([Yup.ref("password")], "rePassword must match with password"),
    phone: Yup.string()
      .required("phone is required")
      .matches(/^01[0125]\d{8}$/, "enter egyption phone"),
  });

  let formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: validYup,
    onSubmit: signup,
  });

  return (
    <div className="py-7">
      <div className="container mx-auto py-8 mt-7">
        <h1 className="text-4xl font-bold mb-4 text-center">Register Now :</h1>

        <form onSubmit={formik.handleSubmit} className="md:max-w-5xl mx-auto">
          {/* NAME */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="text"
              name="name"
              id="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
              border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
              dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
              focus:ring-0 focus:border-green-600 peer"
            />
            <label
              htmlFor="name"
              className="peer-focus:font-bold absolute text-lg text-gray-500 
              dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
              -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
              rtl:peer-focus:left-auto peer-focus:text-green-600 
              peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
              peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
              peer-focus:-translate-y-6"
            >
              full name :
            </label>
            {formik.errors.name && formik.touched.name ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.name}
              </div>
            ) : null}
          </div>

          {/* EMAIL */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="email"
              name="email"
              id="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
              border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
              dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
              focus:ring-0 focus:border-green-600 peer"
            />
            <label
              htmlFor="email"
              className="peer-focus:font-bold absolute text-lg text-gray-500 
              dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
              -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
              rtl:peer-focus:left-auto peer-focus:text-green-600 
              peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
              peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
              peer-focus:-translate-y-6"
            >
              email :
            </label>
            {formik.errors.email && formik.touched.email ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </div>
            ) : null}
          </div>

          {/* PASSWORD */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              name="password"
              id="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
              border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
              dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
              focus:ring-0 focus:border-green-600 peer"
            />
            <label
              htmlFor="password"
              className="peer-focus:font-bold absolute text-lg text-gray-500 
              dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
              -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
              rtl:peer-focus:left-auto peer-focus:text-green-600 
              peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
              peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
              peer-focus:-translate-y-6"
            >
              password :
            </label>
            {formik.errors.password && formik.touched.password ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </div>
            ) : null}
          </div>

          {/* REPASSWORD */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="password"
              name="rePassword"
              id="rePassword"
              value={formik.values.rePassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent 
              border-0 border-b-2 border-gray-300 appearance-none dark:text-white 
              dark:border-gray-600 dark:focus:border-green-500 focus:outline-none 
              focus:ring-0 focus:border-green-600 peer"
            />
            <label
              htmlFor="rePassword"
              className="peer-focus:font-bold absolute text-lg text-gray-500 
              dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 
              -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 
              rtl:peer-focus:left-auto peer-focus:text-green-600 
              peer-focus:dark:text-green-500 peer-placeholder-shown:scale-100 
              peer-placeholder-shown:translate-y-0 peer-focus:scale-75 
              peer-focus:-translate-y-6"
            >
              rePassword :
            </label>
            {formik.errors.rePassword && formik.touched.rePassword ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.rePassword}
              </div>
            ) : null}
          </div>

          {/* PHONE */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="tel"
              name="phone"
              id="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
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
              phone :
            </label>
            {formik.errors.phone && formik.touched.phone ? (
              <div className="text-red-500 text-sm mt-1">
                {formik.errors.phone}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            className="text-white bg-green-700 hover:bg-green-800 
            focus:ring-4 focus:outline-none focus:ring-green-300 font-medium 
            rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center 
            dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
          >
            {isLoading ==true ?<i className="fa-solid fa-spin fa-spinner text-white"></i> : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}
