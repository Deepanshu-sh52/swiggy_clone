export default function ShimmerPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 animate-pulse">
      {/* Navbar Placeholder */}
      {/* <div className="h-12 w-full bg-gray-300 rounded-md mb-6"></div> */}

      {/* Search / Filter bar placeholder */}
      {/* <div className="h-10 w-2/3 bg-gray-300 rounded-md mb-8"></div> */}

      {/* Restaurant Cards Grid */}
      <div className="flex flex-wrap justify-center gap-6">
        {Array(10)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="w-72 bg-gray-200 rounded-2xl shadow-md overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="w-full h-44 bg-gray-300"></div>

              <div className="p-4 space-y-3">
                <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
                <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
                <div className="space-y-2">
                  <div className="h-3 w-11/12 bg-gray-300 rounded"></div>
                  <div className="h-3 w-8/12 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
