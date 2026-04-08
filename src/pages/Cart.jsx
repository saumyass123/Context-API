// import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// function Cart() {

//   const {
//     cart,
//     removeFromCart,
//     increaseQty,
//     decreaseQty
//   } = useContext(CartContext);

//   const total = cart.reduce(
//     (acc, item) => acc + item.price * item.qty,
//     0
//   );

//   return (
//     <div className="p-10">

//       <h1 className="text-2xl mb-5">Cart</h1>

//       {cart.map(item => (
//         <div key={item.id} className="border p-5 mb-4">

//           <h2>{item.name}</h2>
//           <p>${item.price}</p>

//           <button onClick={() => decreaseQty(item.id)}>-</button>
//           {item.qty}
//           <button onClick={() => increaseQty(item.id)}>+</button>

//           <button
//             onClick={() => removeFromCart(item.id)}
//             className="ml-5 text-red-500"
//           >
//             Remove
//           </button>

//         </div>
//       ))}

//       <h2 className="text-xl font-bold">
//         Total: ${total}
//       </h2>

//     </div>
//   );
// }

// export default Cart;





import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty
  } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold mb-8 text-center">
          Shopping Cart
        </h1>

        {/* Empty Cart */}
        {cart.length === 0 && (
          <p className="text-center text-gray-500">
            Your cart is empty 🛒
          </p>
        )}

        {/* Cart Items */}
        <div className="space-y-6">

          {cart.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row justify-between items-center gap-6"
            >

              {/* Product Info */}
              <div className="flex items-center gap-5">
          
               <img 
               src={item.image} 
               alt={item.name}
               className="w-24 h-24 object-contain rounded-md"
               />
                <div>
                  <h2 className="text-lg font-semibold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500">
                    ${item.price}
                  </p>
                </div>
              </div>

              {/* Quantity Control */}
              <div className="flex items-center gap-4">

                <button
                  onClick={() => decreaseQty(item.id)}
                  className="bg-gray-200 px-5 py-1 rounded text-2xl hover:bg-gray-300"
                >
                  -
                </button>

                <span className="text-lg font-semibold">
                  {item.qty}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="bg-gray-200 px-5 py-1 text-2xl rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Remove
              </button>

            </div>
          ))}

        </div>

        {/* Total Section */}
        {cart.length > 0 && (
          <div className="mt-10 bg-white shadow-lg rounded-lg p-6 flex justify-between items-center">

            <h2 className="text-xl font-bold">
              Total: ${total.toFixed(2)}
            </h2>

            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
              Checkout
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default Cart;





