import { GroceryGridcard } from "../utils/Grocery"
import GroceryCard from "./Grocerycard"

export default function Groceryoption(){
    return(
        <div className="mt-20 w-[80%] container mx-auto" >
            <>
                  <h2 className="text-2xl md:text-3xl font-bold text-left text-gray-900 pt-10 mb-8">
                    Shop groceries on Instamart
                  </h2>
                  <div className="flex flex-nowrap overflow-auto">
                    { GroceryGridcard .map((fooddata) => (
                      <GroceryCard key={fooddata.id} fooddata={fooddata}></GroceryCard>
                    ))}
                  </div>
                </>
        </div>
    )
}