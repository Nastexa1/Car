import React from "react";

// Sawiro cars (pexels)
const cars = [
  {
    id: 1,
    name: "Jeep Grand Cherokee",
    price: "$120/day",
    img: "https://images.pexels.com/photos/4756885/pexels-photo-4756885.jpeg?_gl=1*1an075u*_ga*ODQwNjQ1Mjg2LjE3NjU1MjA1NTY.*_ga_8JE65Q40S6*czE3NjU1MjMyMDkkbzIkZzEkdDE3NjU1MjUxNzEkajYwJGwwJGgw"
  },
  {
    id: 2,
    name: "BMW X5",
    price: "$150/day",
    img: "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
  {
    id: 3,
    name: "Audi Q7",
    price: "$180/day",
    img: "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
  {
    id: 4,
    name: "Mercedes-Benz GLE",
    price: "$200/day",
    img: "https://images.pexels.com/photos/3802461/pexels-photo-3802461.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
  {
    id: 5,
    name: "Porsche Cayenne",
    price: "$220/day",
    img: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
  {
    id: 6,
    name: "Range Rover Sport",
    price: "$250/day",
    img: "https://images.pexels.com/photos/1007413/pexels-photo-1007413.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
];

const Cars = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-[#113C3D] text-center mb-12">
          Our Cars
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <img
                src={car.img}
                alt={car.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800">{car.name}</h3>
                <p className="text-orange-500 font-bold mt-2">{car.price}</p>
                <button className="mt-4 px-6 py-2 bg-[#FF7F4B] text-white font-bold rounded-lg hover:bg-orange-600 transition shadow-md">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
