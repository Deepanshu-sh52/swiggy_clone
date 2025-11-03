import { useState,useEffect } from "react";
import { useParams } from "react-router"

export default function SearchFood()
{
    const {id}=useParams();

    const [food,setfood]=useState("");
      let [restdata,setrestdata]=useState([]);

       useEffect(()=>{
               const proxyserver ="https://cors-anywhere.herokuapp.com/";
                const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}&submitAction=ENTER`;
                
                async function fetchdata() {
                    const response=await fetch(proxyserver+swiggyAPI);
                    const data=await response.json();
                    const temp=data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                    const filterdata=temp.filter((item)=> 'title' in item?.card?.card);
                    setrestdata(filterdata);
                }
                fetchdata();
            },[]) 
        console.log(re)

    return(
       <div className="w-[80%] mx-auto mt-20">
       <input
           type="text"
           placeholder="Search here..."
           className="w-full px-6 py-4 text-2xl text-gray-800 bg-gray-100 border border-gray-300 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-green-300 focus:border-green-500 transition-all duration-200 placeholder-gray-400"
           onChange={(e) => setfood(e.target.value)}
      />
      </div>

    )
}