import Image from "next/image";
import { Card } from "@heroui/react"; 
import { MapPin, Calendar, ArrowUpRight } from "lucide-react"; 
import Link from "next/link";

const DestinacationCard = ({ destinacation }) => {
  const {
    country,
    destinationName,
    price,
    duration,
    imageUrl,
    _id,
  } = destinacation;

  return (
    <Card className="max-w-[400px] border-none bg-white shadow-md rounded-xl overflow-hidden group">

      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={destinationName}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <span className="text-sm font-bold">4.5</span>
          <span className="text-yellow-500">★</span>
        </div>
      </div>


      <div className="p-5 space-y-3">
        <div className="flex items-center gap-1 text-gray-500 text-sm">
          <MapPin size={14} />
          <span>{country}</span>
        </div>

        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-800">{destinationName}</h3>
          <div className="text-right">
            <span className="text-xl font-extrabold text-gray-900">${price}</span>
            <span className="text-gray-500 text-xs block">/Person</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar size={16} />
          <span>{duration}</span>
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <Link href={`/destinations/${_id}`}><button className="text-cyan-500 font-bold flex items-center gap-1 hover:underline underline-offset-4">
            BOOK NOW <ArrowUpRight size={16} />
          </button></Link>
        </div>
      </div>
    </Card>
  );
};

export default DestinacationCard;