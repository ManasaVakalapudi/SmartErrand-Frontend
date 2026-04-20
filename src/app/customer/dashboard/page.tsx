"use client";

import React, { useEffect, useState } from "react";
import Errand from "@/components/Errand";
import Image from "next/image";
import { useRouter } from "next/navigation";
import FilterErrands from "@/components/FilterErrands";
import useCustomerErrands from "@/hooks/useCustomerErrands";

const CustomerDashboard = () => {
  const router = useRouter();
  const customerErrands = useCustomerErrands();
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredErrands =
    statusFilter === "all"
      ? customerErrands
      : customerErrands.filter((errand) => errand.status === statusFilter);


  console.log("Customer errands:", customerErrands);
  return (
    <>
      <div className="md:mx-[300px] mx-4 flex items-center justify-between mt-4 md:pt-[90px] pt-[45px] mb-6">
        <h1 className="text-2xl md:font-bold font-semibold">My Errands</h1>
        <div className="flex gap-6 items-center">
          <FilterErrands
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
          />
          <Image
            src="/assets/icons/plus.png"
            alt="Create icon"
            width={30}
            height={30}
            className="cursor-pointer"
            onClick={() => router.push("/customer/create-errand")}
          />
        </div>
      </div>
      <div>
        {filteredErrands.length === 0 ? (
          <p className="text-center">No errands found.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-4 md:mx-[300px] mx-auto py-6">
              {filteredErrands.map((errand) => (
                <li key={errand._id}>
                  <Errand errand={errand} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
};

export default CustomerDashboard;
