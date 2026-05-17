import React from 'react';
import DestinacationCard from '../Components/DestinacationCard';

const DestinationsPage = async () => {
    const res=await fetch('http://localhost:5000/destination')
    const destinations=await res.json()
    return (
       <div className="max-w-7xl mx-auto p-5">
      <h2 className="text-3xl font-bold mb-8">Explore All Destinations</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinations.map((item) => (
          <DestinacationCard key={item._id} destinacation={item} />
        ))}
      </div>
    </div>
    );
};

export default DestinationsPage;