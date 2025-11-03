import { Link } from "react-router";

export default function Restcard({ data }) {
  return (
   
    <>
       <Link to={"/city/delhi/"+data?.info?.id}>
      <div className="w-75 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden cursor-pointer">
        <img
          className="w-full h-44 object-cover"
          src={"https://media-assets.swiggy.com/swiggy/image/upload/" + data?.info?.cloudinaryImageId}
          alt={data?.info?.name}
        />

        <div className="p-4">

          <div className="flex justify-between items-center mb-1">
            
            <h2 className="text-lg font-semibold text-gray-800 truncate">
              {data?.info?.name}
            </h2>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="bg-green-500 text-white px-2 py-0.5 rounded-md text-xs font-medium">
                ⭐ {data?.info?.avgRating}
              </span>
              <span className="text-gray-500">
                {data?.info?.sla?.deliveryTime} min
              </span>
            </div>
          </div>

          <div className="text-sm text-gray-500">
            <div>
              {data?.info?.cuisines.map((item, index) => (
                <span key={index} className="after:content-[',_'] last:after:content-none">
                  {item}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
      </Link>
     </>
    
  );
}
