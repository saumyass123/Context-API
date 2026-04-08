// import React from 'react'
// import { createContext, useState } from "react";

// export const CartContext = createContext();

// function CartProvider({children}) {
//   // ✅ Hooks aur functions ko component ke andar rakhein
//   const [cart, setCart] = useState([]);

//   // add to cart 
//   const addToCart = (product) => {
//     // Spread operator use karne ka sahi tarika (...prev)
//     setCart((prev) => [...prev, product]);
//   }

//   const removeFromCart = (id) => {
//     setCart(cart.filter((item) => item.id !== id));
//   }

//   return (
//     <CartContext.Provider value={{cart, addToCart, removeFromCart}} >
//         {children}
//     </CartContext.Provider>
//   )
// }

// export default CartProvider;



// 


//  import React, { createContext, useReducer } from "react";

//  export const CartContext = createContext();

// const initialState = {
//   cart: []
// };

// function cartReducer(state, action) {

//   switch (action.type) {

//     case "ADD_TO_CART":

//       const exist = state.cart.find(
//         item => item.id === action.payload.id
//       );

//       if (exist) {
//         return {
//           cart: state.cart.map(item =>
//             item.id === action.payload.id
//               ? { ...item, qty: item.qty + 1 }
//               : item
//           )
//         };
//       }

//       return {
//         cart: [...state.cart, { ...action.payload, qty: 1 }]
//       };

//     case "REMOVE_FROM_CART":
//       return {
//         cart: state.cart.filter(
//           item => item.id !== action.payload
//         )
//       };

//     case "INCREASE_QTY":
//       return {
//         cart: state.cart.map(item =>
//           item.id === action.payload
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         )
//       };

//     case "DECREASE_QTY":
//       return {
//         cart: state.cart
//           .map(item =>
//             item.id === action.payload
//               ? { ...item, qty: item.qty - 1 }
//               : item
//           )
//           .filter(item => item.qty > 0)
//       };

//     default:
//       return state;
//   }
// }

// export const CartProvider = ({ children }) => {

//   const [state, dispatch] = useReducer(cartReducer, initialState);

//   const addToCart = product =>
//     dispatch({ type: "ADD_TO_CART", payload: product });

//   const removeFromCart = id =>
//     dispatch({ type: "REMOVE_FROM_CART", payload: id });

//   const increaseQty = id =>
//     dispatch({ type: "INCREASE_QTY", payload: id });

//   const decreaseQty = id =>
//     dispatch({ type: "DECREASE_QTY", payload: id });

//   return (
//     <CartContext.Provider
//       value={{
//         cart: state.cart,
//         addToCart,
//         removeFromCart,
//         increaseQty,
//         decreaseQty
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;   


import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // ✅ ADD TO CART
  const addToCart = (product) => {

    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ✅ REMOVE ITEM
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // ✅ INCREASE QTY
  const increaseQty = (id) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  // ✅ DECREASE QTY
  const decreaseQty = (id) => {

    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter(item => item.qty > 0)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
export default CartProvider;




