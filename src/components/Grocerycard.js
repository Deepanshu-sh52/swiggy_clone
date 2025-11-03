export default function GroceryCard({fooddata}){
    return(
        
        <div className="flex-none">
        <a target="_blank" href={fooddata?.action?.link}>
          <img className="w-40 h-50 object-cover pl-2.5" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+fooddata?.imageId}></img>
        </a>
        <h2 className="text-center mt-2 px-2 font-bold" >{fooddata?.action?.text}</h2>
        </div>
        
    )
}