// import React, { useState, useMemo } from "react";

// function Contact() {

//   const products = [
//     { id: 1, name: "Shoes" },
//     { id: 2, name: "Laptop" },
//     { id: 3, name: "Mobile" },
//     { id: 4, name: "Headphones" },
//     { id: 5, name: "Watch" }
//   ];

//   const [searchText, setSearchText] = useState("");
//   const [query, setQuery] = useState("");

//   // ✅ useMemo filtering
//   const filteredProducts = useMemo(() => {
//     console.log("Filtering running...");
//     return products.filter(product =>
//       product.name.toLowerCase().includes(query.toLowerCase())
//     );
//   }, [query]);

//   return (
//     <div>
//       <h2>Product Search</h2>

//       {/* Input */}
//       <input
//         type="text"
//         placeholder="Search product"
//         onChange={(e) => setSearchText(e.target.value)}
//       />

//       {/* Search Button */}
//       <button onClick={() => setQuery(searchText)}>
//         Search
//       </button>

//       {/* Result */}
//       {filteredProducts.map(item => (
//         <p key={item.id}>{item.name}</p>
//       ))}
//     </div>
//   );
// }

// export default Contact;


// import React, { useState, useMemo } from "react";

// function Contact() {

//   const products = [
//     { id: 1, name: "Mobile", price: 15000 },
//     { id: 2, name: "Laptop", price: 60000 },
//     { id: 3, name: "Watch", price: 3000 },
//     { id: 4, name: "Headphone", price: 2000 }
//   ];

//   const [sortOrder, setSortOrder] = useState("asc");

//   // ✅ useMemo Sorting
//   const sortedProducts = useMemo(() => {
//     console.log("Sorting running...");

//     return [...products].sort((a, b) =>
//       sortOrder === "asc"
//         ? a.price - b.price
//         : b.price - a.price
//     );
//   }, [sortOrder]);

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

//       <h2 className="text-3xl font-bold mb-6">
//         Product Sorting
//       </h2>

//       {/* Buttons */}
//       <div className="flex gap-4 mb-6">
//         <button
//           onClick={() => setSortOrder("asc")}
//           className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
//         >
//           Low → High
//         </button>

//         <button
//           onClick={() => setSortOrder("desc")}
//           className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
//         >
//           High → Low
//         </button>
//       </div>

//       {/* Product List */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-4xl">

//         {sortedProducts.map(item => (
//           <div
//             key={item.id}
//             className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl transition"
//           >
//             <h3 className="text-xl font-semibold mb-2">
//               {item.name}
//             </h3>

//             <p className="text-gray-600 text-lg">
//               ₹{item.price}
//             </p>
//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }

// export default Contact;

// import React, { useState, useMemo } from "react";

// function Contact() {

//   const restaurants = [
//     { id: 1, name: "Burger King", rating: 4.5, time: 25, price: 300 },
//     { id: 2, name: "Domino's", rating: 4.2, time: 30, price: 250 },
//     { id: 3, name: "KFC", rating: 4.7, time: 20, price: 400 },
//     { id: 4, name: "Biryani House", rating: 4.0, time: 35, price: 200 }
//   ];

//   const [sortType, setSortType] = useState("rating");

//   // ✅ useMemo Sorting (REAL PROJECT)
//   const sortedRestaurants = useMemo(() => {

//     console.log("Sorting restaurants...");

//     const data = [...restaurants];

//     switch (sortType) {
//       case "rating":
//         return data.sort((a, b) => b.rating - a.rating);

//       case "time":
//         return data.sort((a, b) => a.time - b.time);

//       case "priceLow":
//         return data.sort((a, b) => a.price - b.price);

//       case "priceHigh":
//         return data.sort((a, b) => b.price - a.price);

//       default:
//         return data;
//     }

//   }, [sortType]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <h1 className="text-3xl font-bold mb-6">
//         Zomato Restaurants
//       </h1>

//       {/* SORT OPTIONS */}
//       <div className="flex gap-3 mb-6 flex-wrap">
//         <button
//           onClick={() => setSortType("rating")}
//           className="px-4 py-2 bg-red-500 text-white rounded"
//         >
//           Rating
//         </button>

//         <button
//           onClick={() => setSortType("time")}
//           className="px-4 py-2 bg-orange-500 text-white rounded"
//         >
//           Fast Delivery
//         </button>

//         <button
//           onClick={() => setSortType("priceLow")}
//           className="px-4 py-2 bg-green-500 text-white rounded"
//         >
//           Price Low
//         </button>

//         <button
//           onClick={() => setSortType("priceHigh")}
//           className="px-4 py-2 bg-blue-500 text-white rounded"
//         >
//           Price High
//         </button>
//       </div>

//       {/* RESTAURANTS */}
//       <div className="grid md:grid-cols-3 gap-5">

//         {sortedRestaurants.map(res => (
//           <div
//             key={res.id}
//             className="bg-white p-5 rounded-xl shadow hover:shadow-lg"
//           >
//             <h2 className="text-xl font-semibold">{res.name}</h2>

//             <p>⭐ Rating: {res.rating}</p>
//             <p>🚚 Delivery: {res.time} min</p>
//             <p>💰 Avg Price: ₹{res.price}</p>
//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }

// export default Contact;


// import React, { useState, useMemo } from "react";

// function Contact() {

//   const jobs = [
//     { id: 1, role: "React Developer", company: "Google", salary: 1200000, experience: 2, posted: 2 },
//     { id: 2, role: "Frontend Engineer", company: "Amazon", salary: 1800000, experience: 3, posted: 1 },
//     { id: 3, role: "UI Developer", company: "Infosys", salary: 600000, experience: 1, posted: 5 },
//     { id: 4, role: "React Intern", company: "Startup", salary: 300000, experience: 0, posted: 3 }
//   ];

//   const [sortType, setSortType] = useState("latest");

//   // ✅ useMemo (REAL LINKEDIN LOGIC)
//   const sortedJobs = useMemo(() => {

//     console.log("Sorting Jobs...");

//     const data = [...jobs];

//     switch (sortType) {
//       case "latest":
//         return data.sort((a, b) => a.posted - b.posted);

//       case "salary":
//         return data.sort((a, b) => b.salary - a.salary);

//       case "experience":
//         return data.sort((a, b) => a.experience - b.experience);

//       default:
//         return data;
//     }

//   }, [sortType]);

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">

//       <h1 className="text-3xl font-bold mb-6">
//         LinkedIn Jobs
//       </h1>

//       {/* SORT OPTIONS */}
//       <div className="flex gap-4 mb-6">
//         <button
//           onClick={() => setSortType("latest")}
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//         >
//           Latest Jobs
//         </button>

//         <button
//           onClick={() => setSortType("salary")}
//           className="bg-green-600 text-white px-4 py-2 rounded"
//         >
//           Highest Salary
//         </button>

//         <button
//           onClick={() => setSortType("experience")}
//           className="bg-purple-600 text-white px-4 py-2 rounded"
//         >
//           Less Experience
//         </button>
//       </div>

//       {/* JOB CARDS */}
//       <div className="grid md:grid-cols-2 gap-5">

//         {sortedJobs.map(job => (
//           <div
//             key={job.id}
//             className="bg-white p-5 rounded-xl shadow hover:shadow-lg"
//           >
//             <h2 className="text-xl font-semibold">{job.role}</h2>

//             <p className="text-gray-600">{job.company}</p>

//             <p>💰 Salary: ₹{job.salary}</p>
//             <p>👩‍💻 Experience: {job.experience} yrs</p>
//             <p>📅 Posted: {job.posted} days ago</p>
//           </div>
//         ))}

//       </div>

//     </div>
//   );
// }

// export default Contact;

import React, { useState, useMemo } from "react";

function Contact() {

  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Laptop", price: 60000 },
    { id: 3, name: "Watch", price: 3000 },
    { id: 4, name: "Headphone", price: 2000 }
  ];

  const [cart, setCart] = useState([]);

  // ✅ Add to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // ✅ Remove item
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // ✅ TOTAL PRICE (useMemo)
  const totalPrice = useMemo(() => {
    console.log("Calculating total price...");

    return cart.reduce(
      (total, item) => total + item.price,
      0
    );
  }, [cart]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      {/* PRODUCTS */}
      <h2 className="text-xl font-semibold mb-3">Products</h2>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button
              onClick={() => addToCart(product)}
              className="bg-blue-500 text-white px-3 py-1 mt-2 rounded"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      <h2 className="text-xl font-semibold mb-3">Cart Items</h2>

      {cart.length === 0 && <p>Cart Empty</p>}

      {cart.map(item => (
        <div
          key={item.id}
          className="flex justify-between bg-white p-3 mb-2 rounded shadow"
        >
          <span>{item.name}</span>
          <span>₹{item.price}</span>

          <button
            onClick={() => removeItem(item.id)}
            className="bg-red-500 text-white px-2 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      {/* TOTAL PRICE */}
      <h2 className="text-2xl font-bold mt-6">
        Total Price: ₹{totalPrice}
      </h2>

    </div>
  );
}

export default Contact;