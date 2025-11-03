import { useSelector } from "react-redux";

export default function Checkout(){
    const items=useSelector(state=>state.cartslice.items);
    console.log(items);
    console.log(1);
    return(
        <div>
          {
            items.map((value, index) => <div key={index} className="text-5xl">{value.name}</div> )
          }
        </div>
    )
}