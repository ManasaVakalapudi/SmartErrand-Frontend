"use client";
import backendConnection from "@/lib/backendConnection";
import React, { useState } from "react";

const CreateErrandPage = () => {
  const [formData, setFormData] = useState({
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
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await backendConnection.post("/errands/createErrand", formData);
      alert("Errand created successfully");
    } catch (error) {
      console.error("Error creating errand", error);
    }
  };

  return (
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
        <div>
          <label htmlFor="pickupLocation">Pickup location:</label>
          <br />
          <input
            type="text"
            id="pickupLocation"
            name="pickupLocation"
            className="border-2 border-gray-200 w-full rounded-md mb-2 h-10"
            value={formData.pickUpLocation.address}
            onChange={(e) =>
              setFormData({
                ...formData,
                pickUpLocation: {
                  ...formData.pickUpLocation,
                  address: e.target.value,
                },
              })
            }
          />
        </div>
        <div>
          <label htmlFor="dropoffLocation">Dropoff location:</label>
          <br />
          <input
            type="text"
            id="dropoffLocation"
            name="dropoffLocation"
            className="border-2 border-gray-200 w-full rounded-md mb-2 h-10"
            value={formData.dropOffLocation.address}
            onChange={(e) =>
              setFormData({
                ...formData,
                dropOffLocation: {
                  ...formData.dropOffLocation,
                  address: e.target.value,
                },
              })
            }
          />
        </div>
        <div>
          <label htmlFor="price">Price:</label>
          <br />
          <input
            type="number"
            id="price"
            name="price"
            className="border-2 border-gray-200 w-full rounded-md mb-2 h-10"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: Number(e.target.value) })
            }
          />
        </div>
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
  );
};

export default CreateErrandPage;
