import { data, useParams  } from "react-router"
import { useEffect,useState } from "react";
import Menucard from "./Menucard";
import { Link } from "react-router";

export default function Restaurantmenu(){
    
    let {id}=useParams();
    let [restdata,setrestdata]=useState([]);
    const[selected,setselected]=useState(null);

     useEffect(()=>{
           const proxyserver ="https://cors-anywhere.herokuapp.com/";
            const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}&submitAction=ENTER`;
            
            async function fetchdata() {
                const response=await fetch(proxyserver+swiggyAPI);
                const data=await response.json();
                const temp=data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
                const filtertemp=temp.filter((item)=> 'title' in item?.card?.card);
                setrestdata(filtertemp);
            }
            fetchdata();
        },[])
        console.log(restdata);

    return(
        <div>

          <Link to={`/city/delhi/${id}/search`}>
             <div className="w-[80%] mt-20 mb-20 mx-auto">
                <p className="w-full text-center  py-6 bg-gray-200 text-2xl rounded-4xl">Search for Dishes</p>
             </div>
          </Link>
          <div className="w-[80%] mt-20 mb-20 mx-auto">
          <button className={`text-2xl py-2 px-6 mr-2 border rounded-2xl ${selected==='veg'? 'text-green-500':'text-black'}`} onClick={()=>setselected(selected=='veg'?null:'veg')}>Veg</button>
          <button className={`text-2xl py-2 px-4 mr-2 border rounded-2xl ${selected==='nonveg'? 'text-red-500':'text-black'}`}onClick={()=>setselected(selected=='nonveg'?null:'nonveg')}>Non-Veg</button>
       
        </div>
        <div className="w-[80%] mx-auto mt-20">   
        {
            restdata.map((menuitem)=><Menucard key={menuitem?.card?.card?.categoryId} menuitem={menuitem?.card?.card} foodselected={selected}></Menucard>)
        }
         
        </div>
          </div>
    )
}