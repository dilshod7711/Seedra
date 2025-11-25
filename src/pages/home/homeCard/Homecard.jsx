import { AiFillStar } from "react-icons/ai";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Homecard = ({ product }) => {
  const navigate = useNavigate();

  function handleNavigate(id) {
    navigate(`/${id}`);
  }
  return (
    <div className="w-full max-w-xs bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden group">
      <div className="relative p-4 flex justify-center items-center h-48 bg-gray-50">
        <img
          onClick={() => handleNavigate(product.id)}
          src={product.images[0] || product.thumbnail}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 p-1 rounded-full bg-white shadow-md cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500 hover:text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
      </div>

      <div className="p-4 pt-3">
        <div className="flex items-center justify-start mb-2">
          <div className="flex items-center space-x-0.5 mr-2">
            <AiFillStar className="text-yellow-500" />
            <AiFillStar className="text-yellow-500" />
            <AiFillStar className="text-yellow-500" />
            <AiFillStar className="text-yellow-500" />
            <AiFillStar className="text-yellow-500" />
            {product.rating}
          </div>
          <span className="text-xs text-gray-500">
            ({product.reviews.length})
          </span>
        </div>

        <h3 className="text-sm font-medium text-gray-800 mb-1 leading-snug h-10 overflow-hidden">
          {product.brand} {product.title}
        </h3>

        <p className="text-xs text-gray-600 mb-3 line-clamp-21">
          for Indoor and Outdoor Planting
        </p>

        <div className="flex justify-between items-center mt-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-gray-800">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="p-2 rounded-full border border-gray-300 hover:bg-green-600 hover:text-white cursor-pointer transition duration-300">
            <IoCartOutline className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homecard;
