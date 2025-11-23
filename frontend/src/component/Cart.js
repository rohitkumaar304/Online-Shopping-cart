import React from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

const Cart = ({ cartAllProduct, setCartAllProduct, userId }) => {
  const handleIncrement = async (id) => {
    const item = cartAllProduct.find(item => item.id === id);
    if (item) {
      try {
        await axios.put(`${API_BASE_URL}/cart/update`, {
          userId,
          productId: id,
          count: item.count + 1
        });
        setCartAllProduct((prevCart) =>
          prevCart.map((item) =>
            item?.id === id ? { ...item, count: item?.count + 1 } : item
          )
        );
      } catch (error) {
        console.error("Error updating cart:", error);
      }
    }
  };

  const handleDecrement = async (id) => {
    const item = cartAllProduct.find(item => item.id === id);
    if (item && item.count > 1) {
      try {
        await axios.put(`${API_BASE_URL}/cart/update`, {
          userId,
          productId: id,
          count: item.count - 1
        });
        setCartAllProduct((prevCart) =>
          prevCart.map((item) =>
            item?.id === id ? { ...item, count: item?.count - 1 } : item
          )
        );
      } catch (error) {
        console.error("Error updating cart:", error);
      }
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/cart/remove/${id}?userId=${userId}`);
      const filteredItem = cartAllProduct?.filter((item) => item?.id !== id);
      setCartAllProduct(filteredItem);
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const totalCount = cartAllProduct.reduce((acc, item) => acc + item.count, 0);
  const totalAmount = cartAllProduct.reduce(
    (acc, item) => acc + item.count * item.price,
    0
  );

  return (
    <div className="container-fluid px-5 py-4" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="row gap-3">
        {cartAllProduct.length > 0 && (
          <div className="col-12 mb-3 text-end pe-5">
            <h5>Total Items: {totalCount}</h5>
            <h5>Total Amount: ₹{totalAmount}</h5>
          </div>
        )}

        {cartAllProduct?.map((product) => (
          <div
            className="col-12 col-md-10 col-lg-8 border rounded p-3 d-flex gap-3 mb-3"
            key={product?.id}
          >
            <div className="p-1">
              <img
                src={product?.img}
                alt={product?.model}
                className="cart-product-size"
              />
            </div>
            <div className="p-1 d-flex flex-column flex-md-row gap-3 w-100 justify-content-between">
              <div>
                <h3 className="text-hiding m-0">
                  {product?.model?.toUpperCase()}
                </h3>
                <p className="m-0 fs-5">
                  <span className="font-bold ">₹</span> {product?.price}
                </p>
                <p className="m-0 font-size-12 font-bold">{product?.space}</p>
                <p className="m-0 font-size-12 font-bold">
                  {product?.camera}
                </p>
                <div className="d-flex gap-3 mt-1 align-items-center">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => handleDecrement(product?.id)}
                  >
                    -
                  </button>
                  <span>{product?.count}</span>
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => handleIncrement(product?.id)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="d-flex flex-column justify-content-between align-items-end">
                <p>{product?.description}</p>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDeleteItem(product?.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {cartAllProduct.length === 0 && (
          <div className="col-12 d-flex align-items-center justify-content-center" style={{ minHeight: '400px' }}>
            <div className="text-center">
              <i className="fa-solid fa-cart-shopping" style={{ fontSize: '4rem', color: '#ccc', marginBottom: '20px' }}></i>
              <h2 className="fs-3 text-muted">Your cart is empty</h2>
              <p className="text-muted">Add some products to get started!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
