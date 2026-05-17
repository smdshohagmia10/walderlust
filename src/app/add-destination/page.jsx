"use client";

import React from "react";



import {
  Button,
  FieldError,
  Input,
  Label,
  TextArea,
  TextField,
  Card,
} from "@heroui/react";

const AddDestinationPage = () => {
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const destination = Object.fromEntries(formData.entries());

    destination.price = parseFloat(destination.price);

    console.log(destination);


    const res = await fetch("http://localhost:5000/destination", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(destination),
    });

    const data = await res.json();

    console.log(data);


    e.target.reset();
  };

  return (
    <Card className="p-5 max-w-3xl mx-auto">
      <form onSubmit={onSubmit} className="p-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Destination Name */}
          <div className="md:col-span-2">
            <TextField name="destinationName" isRequired>
              <Label>Destination Name</Label>
              <Input
                placeholder="Bali Paradise"
                className="rounded-2xl"
              />
              <FieldError />
            </TextField>
          </div>

          {/* Country */}
          <TextField name="country" isRequired>
            <Label>Country</Label>
            <Input
              placeholder="Indonesia"
              className="rounded-2xl"
            />
            <FieldError />
          </TextField>

          {/* ✅ FIXED: HeroUI Select removed */}
          {/* কারণ FormData তে value properly নাও যেতে পারে */}

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Category
            </label>

            <select
              name="category"
              required
              className="w-full border rounded-2xl p-3"
            >
              <option value="">Select Category</option>

              <option value="Beach">Beach</option>

              <option value="Mountain">Mountain</option>

              <option value="City">City</option>

              <option value="Adventure">Adventure</option>

              <option value="Cultural">Cultural</option>

              <option value="Luxury">Luxury</option>
            </select>
          </div>

          {/* Price */}
          <TextField name="price" type="number" isRequired>
            <Label>Price (USD)</Label>

            <Input
              type="number"
              placeholder="1299"
              className="rounded-2xl"
            />

            <FieldError />
          </TextField>

          {/* Duration */}
          <TextField name="duration" isRequired>
            <Label>Duration</Label>

            <Input
              placeholder="7 Days / 6 Nights"
              className="rounded-2xl"
            />

            <FieldError />
          </TextField>

          {/* Departure Date */}
          <div className="md:col-span-2">
            <TextField
              name="departureDate"
              type="date"
              isRequired
            >
              <Label>Departure Date</Label>

              <Input
                type="date"
                className="rounded-2xl"
              />

              <FieldError />
            </TextField>
          </div>

          {/* Image URL */}
          <div className="md:col-span-2">
            <TextField name="imageUrl" isRequired>
              <Label>Image URL</Label>

              <Input
                type="url"
                placeholder="https://example.com/bali.jpg"
                className="rounded-2xl"
              />

              <FieldError />
            </TextField>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <TextField name="description" isRequired>
              <Label>Description</Label>

              <TextArea
                placeholder="Describe the travel experience..."
                className="rounded-3xl"
              />

              <FieldError />
            </TextField>
          </div>
        </div>

        {/* Submit Button */}

        <Button
          type="submit"
          variant="outline"
          className="rounded-none w-full bg-cyan-500 text-white"
        >
          Add Destination
        </Button>
      </form>
    </Card>
  );
};

export default AddDestinationPage;