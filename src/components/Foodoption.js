import { imageGridCards } from "../utils/FoodData"
import FoodCard from "./FoodCard"

export default function Foodoption() {
  return (
    <>
      <div className="w-[80%] container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-left text-gray-900 pt-10 mb-8 mt-10">
          Discover best restaurants on Dineout
        </h2>
        <div className="flex flex-wrap">
          {imageGridCards.map((fooddata) => (
            <FoodCard key={fooddata.id} fooddata={fooddata}></FoodCard>
          ))}
        </div>
      </div>
    </>
  )
}