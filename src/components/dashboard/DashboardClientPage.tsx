
"use client";
import { useState, ChangeEvent, Fragment } from "react";
import axios from "axios";
import Container from "../Container";
import LogoutPage from "../LogoutPage";
import ToastProps from "../toest/ToastProps";

type Product = {
  title: string;
  author: string;
  narrated: string;
  imageUrl: string;
  description: string;
  price: string;
};

export default function DashboardClientPage() {

  const [toast, setToast] = useState({ show: false, message: "" });
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [product, setProduct] = useState<Product>({
    title: "",
    author: "",
    narrated: "",
    imageUrl: "",
    description: "",
    price: "",
  });

  const handleDataProduct = ( e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> ) => {

    const { name, value } = e.target;

    if(name === "price") {
      if(/^0/.test(value)) {
        return;
      }
      if(!/^\d*$/.test(value)) {
        return;
      }
    }

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));

    setRefreshFlag((prev) => !prev);
  };

  const handleCreateProduct = async () => {
    try {
      await axios.post( `${process.env.NEXT_PUBLIC_API_URL}/orderList`, {
          id: Math.floor(Math.random() * 1000 + 1).toString(),
          ...product,
        }
      );

      setToast({
        show: true,
        message: "Book added successfully!",
      });

      setProduct({
        title: "",
        author: "",
        narrated: "",
        imageUrl: "",
        description: "",
        price: "",
      });
    } 
    catch (error) {
      console.error("Error creating product:", error);
    }
  };

  const formFields = [
    { label: "Book title", name: "title", placeholder: "Title...", required: true },
    { label: "Author", name: "author", placeholder: "Author...", required: true },
    { label: "Narrated", name: "narrated", placeholder: "Narrated..." },
    { label: "Image URL", name: "imageUrl", placeholder: "Image url..." },
    { label: "Price", name: "price", placeholder: "Price...", required: true },
  ];

  const inputClass = "w-full bg-gray-200 px-2 py-1 mr-3 rounded-sm cursor-pointer transition-colors duration-300 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-blue-200";


  return (
    
    <div className="pt-1 bg-[radial-gradient(ellipse_at_top,_#f2faf3_5%,_#f6faf2_75%,_#d8f3e9_100%)] min-h-dvh text-center pb-20">
      <Container>
        <ToastProps show={toast.show} message={toast.message}
          onClose={() => setToast({ show: false, message: "" })}
        />

        <h1 className="text-base text-green-900 sm:text-lg md:text-xl font-semibold p-5">
          🔹Welcome to your dashboard page🔹
        </h1>

        <h2 className="text-sm sm:text-base lg:text-base font-semibold bg-gradient-to-r from-[#031877] via-[#6f043b] to-[#0394ad] bg-clip-text text-transparent px-1">
          Please add the new book to the order list
        </h2>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleCreateProduct();
          }}
          className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-y-2 sm:gap-y-5 gap-x-2 mt-5 max-w-sm sm:max-w-md md:max-w-lg xl:max-w-xl shadow-xl px-6 sm:px-10 pt-3 sm:pt-5 pb-5 sm:pb-8 text-left rounded-xl sm:rounded-2xl mx-auto"
        >
          <p className="col-span-2 px-3 font-semibold font-tinos sm:mb-2 text-lg sm:text-xl text-blue-900">
            Please fill out the form
          </p>
          {formFields.map((item) => (
            <div key={item.name} className="col-span-2 flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <label htmlFor={item.name}
                className="text-sm sm:text-base font-medium text-gray-700 sm:ml-3 w-full sm:w-[180px]"
              >
                {item.label}
              </label>
              <input id={item.name}
                name={item.name}
                type="text"
                value={product[item.name as keyof Product]}
                placeholder={item.placeholder}
                required={item.required}
                onChange={handleDataProduct}
                className="w-full bg-gray-200 px-1 sm:px-2 sm:py-1 rounded-md sm:rounded-sm cursor-pointer border sm:border-0 sm:border-solid border-gray-400 transition-colors duration-300 ease-in-out focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-blue-500/50"
              />
            </div>
          ))}
          {/* Textarea */}
          <div className="col-span-2 flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2">
            <label htmlFor="description"
              className="text-sm sm:text-base font-medium text-gray-700 sm:ml-3 w-full sm:w-[180px]"
            >
              Description
            </label>
            <textarea 
              id="description"
              name="description"
              value={product.description}
              onChange={handleDataProduct}
              placeholder="Description..."
              required
              className="w-full bg-gray-200 px-2 py-1 mb-2 rounded-md sm:rounded-sm sm:h-20 transition-colors duration-300 focus:outline-none focus:border-sky-700 focus:ring-1 focus:ring-blue-300"
            />
          </div>
            <div className="col-span-2 flex justify-center items-center sm:justify-between m-2 sm:mt-0">
              <label className="hidden sm:inline font-specialGothic text-darkBlue ml-3 items-center translate-y-[10px]">
                Add to list
              </label>
              <button type="submit"
                className="bg-blue-700 sm:px-3 py-1 text-sm sm:text-base text-white rounded hover:bg-blue-800 transition-colors duration-500 sm:mt-1 w-full sm:w-auto mx-3"
              >
                ADD
              </button>
            </div>
          <LogoutPage key={refreshFlag.toString()} />
        </form>
      </Container>
    </div>
  );
}
