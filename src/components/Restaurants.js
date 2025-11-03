import { useEffect, useState } from "react";
import Restcard from "./Restcard";
import Shimmercard from "./Simmercard";

export default function Restaurants(){

    const [restdata,setrestdata]=useState([]);

    useEffect(()=>{
         const proxyserver = "https://cors-anywhere.herokuapp.com/";


        const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.960059122809971&lng=77.57337538383284&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING#";
        
        async function fetchdata() {
            const response=await fetch(proxyserver+swiggyAPI)
            const data=await response.json();
            setrestdata(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        }
        fetchdata();
    },[])
    
    if(restdata.length==0)
    {
        return(   <Shimmercard></Shimmercard>)
    } 
    
     return(
        <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
            {
                restdata.map((data) => ( <Restcard key={data?.info?.id} data={data}></Restcard> ))
            }
        </div>

    );
}
// proxy swerer:-https://cors-anywhere.herokuapp.com/corsdemo