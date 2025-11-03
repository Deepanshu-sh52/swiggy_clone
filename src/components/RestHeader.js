import { useSelector } from "react-redux";
import { Link } from "react-router";
export default function RestHeader() {
  const items = useSelector((state) => state.cartslice.items);

  return (
    <div className="w-full bg-white shadow-md">
      <div className="container mx-auto py-4 px-8 flex justify-between items-center">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <div className="bg-orange-500 text-white text-3xl font-bold px-4 py-2 rounded-xl shadow-sm cursor-pointer hover:bg-orange-600 transition-all duration-200">
            Swiggy
          </div>
        </div>

        {/* Right: Cart */}
        <div className="flex items-center space-x-2 cursor-pointer group">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-gray-700 group-hover:text-orange-500 transition-colors duration-200"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.293 2.586A1 1 0 007.618 17h8.764a1 1 0 00.911-.586L19 13M7 13L5.4 5M9 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
            />
          </svg>
          <Link to="/Checkout">;
          <p className="text-xl font-medium text-gray-700 group-hover:text-orange-500 transition-colors duration-200">
            Cart ({items.length})
          </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
