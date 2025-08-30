import Link from "next/link";

const TeachersSection = () => {
  return (
    <section className="bg-white py-16 ">
      <div className="container mx-auto px-6">
        <h2 className="mb-8 text-center text-3xl font-semibold text-gray-800">
          Teachers love these
        </h2>
        <div className="relative">
          {/* Cards */}
          <div className="flex flex-nowrap space-x-6 overflow-x-auto pb-4">
            {/* Card 1 */}
            <div className="w-64 flex-shrink-0 rounded-xl border border-gray-400 bg-white shadow hover:shadow-lg hover:border-purple-500 hover:cursor-pointer sm:w-64 md:w-72">
              <img
                src="/path/to/card1.png"
                alt="Butterfly life cycle"
                className="h-40 w-full rounded-t-xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-700">Animals</h3>
                <p className="text-sm text-gray-500">Read And Construct Animal Life Cycle</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                  <span className="flex items-center space-x-2 rounded-full bg-white px-3 py-1">
                    <img src="/icons/science.svg" alt="Science icon" className="h-4 w-4" />
                    <span>Science</span>
                  </span>
                  <span className="flex items-center space-x-2 rounded-full bg-white px-3 py-1">
                    <img src="/icons/grade.svg" alt="Grade icon" className="h-4 w-4" />
                    <span>Fourth Grade</span>
                  </span>
                </div>
                <hr className="my-6 border-gray-400" />
                <Link
                  href="/presentation/animals-life-cycle"
                  className="mt-2 block w-full rounded-md bg-transparent py-2 text-center text-sm text-black"
                >
                  View Presentation
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="w-64 flex-shrink-0 rounded-xl border border-gray-400 bg-white shadow hover:shadow-lg hover:border-purple-500 hover:cursor-pointer sm:w-64 md:w-72">
              <img
                src="/path/to/card1.png"
                alt="Butterfly life cycle"
                className="h-40 w-full rounded-t-xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-700">Animals</h3>
                <p className="text-sm text-gray-500">Read And Construct Animal Life Cycle</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
                  <span className="flex items-center space-x-2 rounded-full bg-white px-3 py-1">
                    <img src="/icons/science.svg" alt="Science icon" className="h-4 w-4" />
                    <span>Science</span>
                  </span>
                  <span className="flex items-center space-x-2 rounded-full bg-white px-3 py-1">
                    <img src="/icons/grade.svg" alt="Grade icon" className="h-4 w-4" />
                    <span>Fourth Grade</span>
                  </span>
                </div>
                <hr className="my-6 border-gray-400" />
                <Link
                  href="/presentation/animals-life-cycle"
                  className="mt-2 block w-full rounded-md bg-transparent py-2 text-center text-sm text-black"
                >
                  View Presentation
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="w-64 flex-shrink-0 rounded-xl border border-gray-200 bg-white shadow hover:shadow-lg sm:w-64 md:w-72">
              <img
                src="/path/to/card4.png"
                alt="Identify Mis"
                className="h-40 w-full rounded-t-xl object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-700">Mixed Operations</h3>
                <p className="text-sm text-gray-500">Identify Misplaced Operators</p>
                <div className="mt-4 flex flex-wrap space-x-2 text-xs text-gray-600">
                  <span className="rounded-full bg-gray-100 px-2 py-1">Math</span>
                  <span className="rounded-full bg-gray-100 px-2 py-1">Sixth grade</span>
                </div>
                <Link
                  href="/presentation/mixed-operations"
                  className="mt-4 block w-full rounded-md bg-[#9500DE] py-2 text-center text-sm text-white hover:bg-[#7c00b9]"
                >
                  View Presentation
                </Link>
              </div>
            </div>
          </div>

          {/* Arrows (static placeholders) */}
          <button
            aria-label="Previous"
            className="absolute left-0 top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow md:block"
            type="button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            aria-label="Next"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow md:block"
            type="button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Explore button */}
        <div className="mt-12 text-center">
          <Link
            href="/explore"
            className="rounded-full bg-[#9500DE] px-8 py-3 text-white hover:bg-[#7c00b9]"
          >
            Explore Lessn Library
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TeachersSection;
