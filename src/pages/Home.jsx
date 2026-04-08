import React, { useContext, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

function Home() {

const {addToCart} = useContext(CartContext);

  const products = [
    {
      id: 1,
      name: "Men’s Air Zoom VTR 3",
      price: "$90.5",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      id: 2,
      name: "Women’s React Swift 2K4",
      price: "$146",
      image:
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5"
    },
    {
      id: 3,
      name: "Men’s Air Max Nova 5",
      price: "$278",
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
    },
    {
      id: 4,
      name: "Women’s ZoomX Glide 2.0",
      price: "$416",
      image:
        "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
    },
    {
      id: 5,
      name: "Men’s Pegasus XTR 4K2",
      price: "$227",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772"
    },
    {
      id: 6,
      name: "Women’s Free Run Evo 3",
      price: "$124",
      image:
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5"
    }
  ];

  return (
    <div className="bg-gray-100 py-16 px-5">

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-3xl font-bold">New Arrival Shoes</h1>
        <p className="text-gray-500">Fresh Kicks Just Landed!</p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 sm:grid-cols-2 gap-8">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-5 hover:shadow-xl hover:scale-105 transition"
          >
            {/* Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-contain mb-4"
            />

            {/* Name */}
            <h3 className="font-semibold text-lg mb-3">
              {product.name}
            </h3>

            {/* Price + Button */}
            <div className="flex justify-between items-center">
              <p className="text-xl font-bold">{product.price}</p>

              <button 
              onClick={()=> addToCart(product)}
              className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Add To Cart
                <FaShoppingCart />
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;