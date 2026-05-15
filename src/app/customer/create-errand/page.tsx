"use client";
import backendConnection from "@/lib/backendConnection";
import React, { useState } from "react";
import AddressAutoComplete from "@/components/AddressAutoComplete";
import { calculateDistance } from "@/utils/distance";
import { ToastContainer, toast } from "react-toastify";

const CreateErrandPage = () => {
  const errandCreatedToast = () =>
    toast.success("Errand created successfully!");
  const [distance, setDistance] = useState(0);
  const [addressResetTrigger, setAddressResetTrigger] = useState(0);
  const initialFormData = {
    title: "",
    description: "",
    pickUpLocation: {
      address: "",
      latitude: 0,
      longitude: 0,
    },
    dropOffLocation: {
      address: "",
      latitude: 0,
      longitude: 0,
    },
    price: 0,
  };
  const [formData, setFormData] = useState(initialFormData);

  const updateDistanceAndPrice = (
    pickUp: { latitude: number; longitude: number },
    dropOff: { latitude: number; longitude: number },
  ) => {
    if (
      !pickUp.latitude ||
      !pickUp.longitude ||
      !dropOff.latitude ||
      !dropOff.longitude
    ) {
      setDistance(0);
      return;
    }
    const calculatedDistance = calculateDistance(
      pickUp.latitude,
      pickUp.longitude,
      dropOff.latitude,
      dropOff.longitude,
    );
    setDistance(calculatedDistance);
    // Simple pricing logic: base price + distance-based fee
    const basePrice = 10; // base price in currency units
    const distanceFee = calculatedDistance * 5; // e.g., 5 currency units per km
    setFormData((prev) => ({
      ...prev,
      price: basePrice + distanceFee,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await backendConnection.post("/errands/createErrand", formData);
      errandCreatedToast();
      setFormData(initialFormData);
      setDistance(0);
      setAddressResetTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Error creating errand", error);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="md:mt-[150px] w-1/3 mx-auto border-2 border-gray-200 rounded-lg py-6 shadow-md">
        <form className="px-10" onSubmit={handleSubmit}>
          <h1 className="text-xl font-bold mb-4 text-center">
            Create New Errand
          </h1>
          <div>
            <label htmlFor="title">Title:</label>
            <br />
            <input
              type="text"
              id="title"
              name="title"
              className="border-2 border-gray-200 w-full rounded-md mb-2 h-10"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>
          <div>
            <label htmlFor="description">Description:</label>
            <br />
            <textarea
              id="description"
              name="description"
              className="border-2 border-gray-200 w-full rounded-md mb-2"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>
          </div>
          <AddressAutoComplete
            label="Pickup Location"
            resetTrigger={addressResetTrigger}
            onSelect={(data) =>
              setFormData((prev) => {
                const updatedFormData = {
                  ...prev,
                  pickUpLocation: data,
                };
                updateDistanceAndPrice(
                  updatedFormData.pickUpLocation,
                  updatedFormData.dropOffLocation,
                );
                return updatedFormData;
              })
            }
          />
          <AddressAutoComplete
            label="Dropoff Location"
            resetTrigger={addressResetTrigger}
            onSelect={(data) =>
              setFormData((prev) => {
                const updatedFormData = {
                  ...prev,
                  dropOffLocation: data,
                };
                updateDistanceAndPrice(
                  updatedFormData.pickUpLocation,
                  updatedFormData.dropOffLocation,
                );
                return updatedFormData;
              })
            }
          />
          {distance > 0 && (
            <div className="mb-2">
              <p>
                Distance: {distance.toFixed(2)} km | Price: Rs.
                {formData.price.toFixed(2)}
              </p>
            </div>
          )}
          <div>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md w-full mt-4"
            >
              Create Errand
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateErrandPage;
