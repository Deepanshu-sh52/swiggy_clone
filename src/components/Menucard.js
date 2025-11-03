import { useState } from "react";
import Restinfo from "./Restinfo"
export default function Menucard({menuitem,foodselected}){
         
   
    if("categories" in menuitem)
    {
          return (
           <div className="w-full">
           <p className="text-2xl font-bold">{menuitem?.title}</p>
        <div>
          {menuitem?.categories?.map((item) => (
            <Menucard key={item?.categoryId} menuitem={item} foodselected={foodselected}/>
          ))}
        </div>
        </div>
           );
    }    
    if(foodselected==="veg")
    { return(
       <div className="w-full mb-4">
        <p className="text-2xl font-bold">{menuitem?.title}</p>
        <div>
        {
            menuitem?.itemCards?.filter((food)=> "isVeg" in food?.card?.info).map((items)=> <Restinfo key={items?.card?.info?.id} restdata={items?.card?.info}></Restinfo>)
        }
        </div>
        </div>
    )
    }
    if(foodselected==="nonveg")
    {
      return(
       <div className="w-full mb-4">
        <p className="text-2xl font-bold">{menuitem?.title}</p>
        <div>
        {
            menuitem?.itemCards?.filter((food)=> !("isVeg" in food?.card?.info)).map((items)=> <Restinfo key={items?.card?.info?.id} restdata={items?.card?.info}></Restinfo>)
        }
        </div>
        </div>
      )
    }
    return(

        
        <div className="w-full mb-4">
        <p className="text-2xl font-bold">{menuitem?.title}</p>
        <div>
        {
            menuitem?.itemCards?.map((items)=> <Restinfo key={items?.card?.info?.id} restdata={items?.card?.info}></Restinfo>)
        }
        </div>
        </div>
    )
}