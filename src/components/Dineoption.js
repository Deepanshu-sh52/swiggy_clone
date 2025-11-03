import { Dinedata } from "../utils/DineData"
import Dinecard from "./Dinecard"
export default function Dineoption(){
    return(
        <div className="w-[80%] mx-auto mt-30">
            <p className="text-3xl font-bold">Discover best restaurants on Dineout</p>
            <div className="flex flex-nowrap overflow-x-auto gap-4 mb-20">
                {
                 Dinedata.map((restdata)=><Dinecard key={restdata?.info?.id} restdata={restdata}></Dinecard>)
                }
            </div>
        </div>
    )
}