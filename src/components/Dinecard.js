export default function Dinecard({ restdata }) {
    return (
        <div className="w-80 flex-none transition-transform duration-300 hover:scale-105">
            <a target="_blank" href={restdata.cta.link} className="block">
                <div className="relative mt-7 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <img 
                        className="w-full h-48 object-cover"
                        src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restdata?.info?.mediaFiles[0]?.url}
                        alt={restdata?.info?.name || "Restaurant image"}
                    />
                    {/* Gradient overlay for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    
                    {/* Restaurant name */}
                    <p className="absolute bottom-14 left-4 text-xl font-semibold text-white truncate max-w-[70%]">
                        {restdata?.info?.name}
                    </p>
                    
                    {/* Rating badge */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
                        <span className="text-yellow-400">⭐</span>
                        <p className="text-sm font-medium text-white">
                            {restdata?.info?.rating?.value}
                        </p>
                    </div>
                </div>
            </a>
        </div>
    )
}