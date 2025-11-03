import { useState } from "react";
import { addItem,IncrementItems,DecrementItems } from "../../stored/CartSlicer";
import { useDispatch, useSelector } from "react-redux";

export default function Restinfo({ restdata }) {
  const dispatch=useDispatch();

  const items=useSelector(state=>state.cartslice.items);
  const element=items.find(item=>item.id==restdata.id);
  const count= element? element.quantity:0;

  function handleAdditems()
  {
      dispatch(addItem(restdata));
  }
  function handleIncrementItems()
  {
      dispatch(IncrementItems(restdata));
  }
  function handleDecrementItems()
  {
     dispatch(DecrementItems(restdata));
  }

  return (
    <div className="flex justify-between items-start gap-6 mb-6 p-5 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
      
      {/* Left Section — Restaurant Details */}
      <div className="w-[70%]">
        {/* Dish name */}
        <p className="text-2xl font-semibold text-gray-900 mb-1">
          {restdata?.name}
        </p>

        {/* Price */}
        <p className="text-lg text-gray-800 font-medium mb-2">
          ₹
          {restdata?.defaultPrice
            ? restdata.defaultPrice / 100
            : restdata?.price / 100 || "N/A"}
        </p>

        {/* Ratings */}
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-green-600 text-white text-sm font-semibold px-2.5 py-1 rounded-md flex items-center gap-1">
            ⭐ {restdata?.ratings?.aggregatedRating?.rating || "—"}
          </span>
          <span className="text-gray-600 text-sm">
            ({restdata?.ratings?.aggregatedRating?.ratingCountV2 || "No ratings"})
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed line-clamp-2">
          {restdata?.description || "No description available."}
        </p>
      </div>

      {/* Right Section — Image + Add Button */}
      <div className="w-[25%] relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
        <img
          className="w-full h-40 object-cover"
          src={`https://media-assets.swiggy.com/swiggy/image/upload/${restdata?.imageId}`}
          alt={restdata?.name || "Menu item"}
        />

        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>

        {/* Add / Counter */}
        {count === 0 ? (
          <button
            onClick={() => handleAdditems()}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 
                       bg-green-600 text-white font-semibold text-sm px-5 py-1.5
                       rounded-md shadow-md hover:bg-green-700 transition-all duration-200 
                       hover:scale-105 active:scale-95"
          >
            ADD
          </button>
        ) : (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 
                       flex items-center bg-white border border-gray-300 
                       rounded-full px-3 py-1 shadow-md gap-4 text-lg font-semibold 
                       text-gray-700"
          >
            <button
              onClick={() => handleDecrementItems()}
              className="text-green-600 hover:text-green-700 text-xl font-bold transition-transform duration-150 active:scale-90"
            >
              –
            </button>
            <span className="text-gray-800 select-none">{count}</span>
            <button
              onClick={() =>handleIncrementItems()}
              className="text-green-600 hover:text-green-700 text-xl font-bold transition-transform duration-150 active:scale-90"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
