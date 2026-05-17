
import { Button } from "@heroui/react";

import EditModal from "../../Components/EditModal";
import Image from "next/image";


const DetailsPage = async ({params}) => {

    

    const {id}=await params

    const res=await fetch(`http://localhost:5000/destination/${id}`)
    const destination=await res.json()
    //   const {
//     country,
//     destinationName,
//     price,
//     duration,
//     imageUrl,
    
//   } = destination;

const {
    country,
    destinationName,
    price,
    duration,
    imageUrl,
    category,
    description,
    departureDate
  } = destination;


    console.log(destination)
    return (
       <div className="max-w-7xl mx-auto p-5 font-sans min-h-screen">

      {/* <div className="flex justify-between items-center mb-6">
        <button className="text-gray-600 hover:text-black transition-all flex items-center gap-2 font-medium">
          ← Back to Destinations
        </button>
        <div className="flex gap-3">
          <button className="border border-gray-300 px-5 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-50">
            ✎ Edit
          </button>
          <button className="border border-red-200 text-red-500 px-5 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-red-50">
            🗑 Cancel
          </button>
        </div>
      </div> */}
    <EditModal></EditModal>

      <div className="relative w-full h-[450px] mb-10 overflow-hidden rounded-2xl shadow-lg">
        <Image
          src={imageUrl}
          alt={destinationName}
          fill
          className="object-cover"
          priority
        />
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        

        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-3 uppercase tracking-wider font-semibold">
            📍 {country}
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 mb-5 tracking-tight">
            {destinationName}
          </h1>
          
          <div className="flex items-center gap-8 mb-10 pb-8 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-yellow-500 text-xl">★</span>
              <span className="font-bold text-gray-800 text-lg">4.9</span>
              <span className="text-gray-400 font-normal">(234 reviews)</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              📅 {duration}
            </div>
          </div>

          <section className="mb-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Overview</h3>
            <p className="text-gray-600 leading-relaxed text-lg italic">
              {description || "Experience the breathtaking beauty and culture of this unique destination."}
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Highlights</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-center gap-3 text-gray-700">
                <span className="text-green-500 font-bold">✓</span> Luxury accommodation
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <span className="text-green-500 font-bold">✓</span> Category: {category}
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <span className="text-green-500 font-bold">✓</span> Expert local guide
              </li>
              <li className="flex items-center gap-3 text-gray-700">
                <span className="text-green-500 font-bold">✓</span> 24/7 customer support
              </li>
            </ul>
          </section>
        </div>


        <div className="sticky top-10 h-fit bg-white border border-gray-200 rounded-3xl p-8 shadow-xl">
          <p className="text-gray-500 text-sm font-medium mb-1">Starting from</p>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-black text-cyan-600">${price}</span>
            <span className="text-gray-400 font-medium text-sm">per person</span>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Departure Date</label>
            <div className="w-full bg-gray-50 p-4 rounded-xl text-gray-700 border border-gray-100 font-semibold">
              {departureDate || "05/15/2026"}
            </div>
          </div>

                <Button variant="secondary">Secondary</Button>


          <div className="space-y-4 border-t border-gray-50 pt-6">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="text-green-500 text-lg">✓</span> Free cancellation up to 7 days
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="text-green-500 text-lg">✓</span> Travel insurance included
            </div>
          </div>
        </div>

      </div>
    </div>
    );
};

export default DetailsPage;