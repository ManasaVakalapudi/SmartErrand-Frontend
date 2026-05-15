import React from "react";
import ErrandStatusBadge from "./ErrandStatusBadge";

interface ErrandProps {
  errand: {
    _id: string;
    [key: string]: any;
  };
}
const Errand = ({ errand }: ErrandProps) => {

  return (
    <div className="w-full h-[130px] border-2 border-gray rounded-lg p-4 flex items-center justify-between shadow-md hover:shadow-xl transition">
      <div>
        <h3 className="font-semibold">{errand.title}</h3>
        <p className="hidden lg:block">{errand.description}</p>
        <p>
          📍 {errand.pickUpLocation.address} → {errand.dropOffLocation.address}
        </p>
        <p className="font-semibold text-gray-800 mt-2">₹{errand.price.toFixed(2)}</p>
      </div>
      <div className="border-2 rounded-md text-xs font-medium">
       <ErrandStatusBadge status={errand.status} />
      </div>
    </div>
  );
};

export default Errand;
