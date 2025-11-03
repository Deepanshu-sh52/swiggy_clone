export default function FoodCard({fooddata}){
    // Fix the URL by re 
    const fixedLink = fooddata?.action?.link?.replace(/\s/g, '');
    
    return(
        <>
        <a target="_blank" href={fixedLink}>
          <img className="w-40 h-50 object-cover pl-2.5" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+fooddata?.imageId}></img>
        </a>
        </>
    )
}