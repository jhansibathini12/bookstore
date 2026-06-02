import { createContext, useState, useEffect } from 'react';

const CartContext = createContext({
  cartList: [],
  addCartItem: () => {},
  removeCartItem: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
  removeAllCartItems: () => {},
  favoritesList: [],
  toggleFavorite: () => {},
});

export const CartProvider = ({ children }) => {
  const [cartList, setCartList] = useState(() => {
    try {
      const storedCart = localStorage.getItem('cart_list');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch {
      return [];
    }
  });

  const [favoritesList, setFavoritesList] = useState(() => {
    try {
      const storedFavorites = localStorage.getItem('favorites_list');
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart_list', JSON.stringify(cartList));
  }, [cartList]);

  useEffect(() => {
    localStorage.setItem('favorites_list', JSON.stringify(favoritesList));
  }, [favoritesList]);

  const addCartItem = (bookObj) => {
    setCartList((prevCartList) => {
      const bookExists = prevCartList.find((item) => item.id === bookObj.id);
      if (bookExists) {
        return prevCartList.map((item) =>
          item.id === bookObj.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCartList, { ...bookObj, quantity: 1 }];
    });
  };

  const removeCartItem = (id) => {
    setCartList((prevCartList) => prevCartList.filter((item) => item.id !== id));
  };

  const incrementCartItemQuantity = (id) => {
    setCartList((prevCartList) =>
      prevCartList.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementCartItemQuantity = (id) => {
    setCartList((prevCartList) => {
      const targetItem = prevCartList.find((item) => item.id === id);
      if (targetItem && targetItem.quantity > 1) {
        return prevCartList.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCartList.filter((item) => item.id !== id);
    });
  };

  const removeAllCartItems = () => {
    setCartList([]);
  };

  const toggleFavorite = (bookObj) => {
    setFavoritesList((prevFavoritesList) => {
      const bookExists = prevFavoritesList.some((item) => item.id === bookObj.id);
      if (bookExists) {
        return prevFavoritesList.filter((item) => item.id !== bookObj.id);
      }
      return [...prevFavoritesList, bookObj];
    });
  };

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeAllCartItems,
        favoritesList,
        toggleFavorite,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
