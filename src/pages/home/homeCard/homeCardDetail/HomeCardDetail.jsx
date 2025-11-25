import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../../../../API/api";

const HomeCardDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(2);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((error) => console.error("Mahsulot yuklashda xato:", error));
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-green-600"></div>
      </div>
    );
  }

  const sizeOptions = [1, 2, 3, 4, 5];
  const basePrice = "1.56";
  const currentPrice = "12.56";
  const originalPrice = "15.56";

  return (
    <div className="p-5 max-w-6xl mx-auto">
      <div className="text-blue-600 mb-2 text-sm md:text-base">
        Main / Catalog / Vegetables / Cucumber /{" "}
        <span className="font-bold">SEEDRA cucumber</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 border border-gray-200 p-5 rounded-lg bg-white shadow-md">
        <div className="flex-1 lg:flex-[1_1_40%]">
          <img
            src={product.images ? product.images[0] : product.thumbnail}
            alt={product.title}
            className="w-full h-auto rounded-lg object-cover border border-gray-100"
          />
          <div className="flex mt-2 gap-2 overflow-x-auto"></div>
        </div>

        <div className="flex-1 lg:flex-[1_1_60%]">
          <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-800">
            SEEDRA {product.title || "Corn"} - Bodacious Hybrid Seeds for Indoor
            and Outdoor Planting
          </h2>

          <div className="flex items-center gap-3 mb-5">
            <span className="text-green-600 font-bold flex items-center">
              <span role="img" aria-label="available" className="mr-1">
                ✅
              </span>{" "}
              AVAILABLE
            </span>
            <span className="border border-gray-300 px-2 py-0.5 rounded-md text-sm text-gray-600">
              VEGETABLES
            </span>
          </div>

          <div className="mb-6">
            <p className="font-bold mb-3 text-lg">Size: {selectedSize} PACK</p>
            {sizeOptions.map((size) => (
              <div
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex justify-between items-center p-3 rounded-lg mb-2 cursor-pointer transition duration-200 
                  ${
                    size === selectedSize
                      ? "border-2 border-green-500 bg-green-50 shadow-md"
                      : "border border-gray-200 hover:border-gray-300 bg-white"
                  }`}
              >
                <div className="flex items-center">
                  <input
                    type="radio"
                    checked={size === selectedSize}
                    onChange={() => setSelectedSize(size)}
                    className="mr-3 h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500 cursor-pointer"
                  />
                  <span className="text-gray-700">{size} pack</span>
                </div>
                <span className="text-gray-500 text-sm">
                  start from ${basePrice}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-8 pt-4 border-t border-gray-200">
            <div className="mb-4 sm:mb-0">
              <span className="line-through text-gray-500 mr-3 text-lg">
                ${originalPrice}
              </span>
              <span className="text-3xl font-extrabold text-gray-900">
                ${currentPrice}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                className="bg-white border border-green-500 text-green-500 p-3 rounded-full hover:bg-gray-100 transition duration-150"
                aria-label="Wishlist"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-.318-.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition duration-150 shadow-md whitespace-nowrap">
                Add to card
              </button>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-gray-200">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Brand: {product.brand || "SEEDRA"}
            </h3>
            <p className="text-gray-600 text-sm">
              {product.description || "Mahsulot tavsifi bu yerda..."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCardDetail;
