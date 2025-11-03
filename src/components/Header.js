import { Link } from "react-router"

export  default function Header(){
    return(
        <header className="bg-[#ff5200] font-serif" >
            {/* top div logo and few button */}
            <div  className="flex justify-between container mx-auto py-8" >
                <img className="w-40 h-12" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>

                <div className=" text-white text-base font-bold flex gap-15 items-center">
                  < a target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                  <a target="_blank" href="https://partner.swiggy.com/login#/swiggy">Partener with us</a>
                  <a className="border border-white py-3 px-4 rounded-2xl" target="_blank" href="https://www.swiggy.com/corporate/">Get The App</a>
                  <a className="border border-black bg-black py-3 px-4 rounded-2xl"target="_blank" href="https://www.swiggy.com/corporate/">Sign in</a>
                </div>
            </div>
             
            {/* middle div with images and inpu  fields and centre heading */}
            <div className="pt-16 pb-8 relative">
                {/* images of vegitable and sussi */}
                <img  className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
                <img  className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
                 
                  {/* main hedding */}
                <div className="max-w-[60%] text-white font-bold text-5xl container mx-auto text-center">
                  Order food. Discover best restaurants. Swiggy it!
                </div>
                 
                 {/* input feilds */}
                <div className="max-w-[70%] container mx-auto flex gap-5 mt-10">
                     <div className="relative bg-white w-[40%] rounded-2xl">
                         <svg className="absolute left-6 top-1/2 transform -translate-y-1/2 text-orange-500 w-8 h-8" fill="currentColor"viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                         <input className="w-full text-xl pl-20 pr-6 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Enter your delivery location" />
                     </div>
                  <div className="relative bg-white w-[55%] rounded-2xl">
                  <svg className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-700 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <input className="w-full text-xl px-6 pr-16 py-4 rounded-2xl border-none focus:outline-none focus:ring-2 focus:ring-gray-300" placeholder="Search for restaurant, item or more" />
                  </div>
                </div>
            </div>
            
            {/* bottom div */}
          <div className="w-full max-w-[80%] mx-auto flex justify-center items-center gap-4">
            <Link to="/restaurant">
             <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png" alt="Food Delivery"/> 
            </Link>

            <a href="https://www.swiggy.com/dineout">
            <img 
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/8fa21ee7-affd-43a4-b14d-978c9b372159_DO2BU.png" alt="Dineout"/>
            </a>
          </div>

        </header>
    )
}