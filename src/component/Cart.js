import React from "react";

const Cart = ({ cartAllProduct, setCartAllProduct }) => {
  const handleIncrement = (id) => {
    setCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item?.id === id ? { ...item, count: item?.count + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    setCartAllProduct((prevCart) =>
      prevCart.map((item) =>
        item?.id === id && item.count > 1
          ? { ...item, count: item?.count - 1 }
          : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    const filteredItem = cartAllProduct?.filter((item) => item?.id !== id);
    setCartAllProduct(filteredItem);
  };

  const totalCount = cartAllProduct.reduce((acc, item) => acc + item.count, 0);
  const totalAmount = cartAllProduct.reduce(
    (acc, item) => acc + item.count * item.price,
    0
  );

  return (
    <div className="container-fluid">
      <div className="row p-3 gap-3">
        {cartAllProduct.length > 0 && (
          <div className="col-12 mb-3 text-end pe-5">
            <h5>Total Items: {totalCount}</h5>
            <h5>Total Amount: ₹{totalAmount}</h5>
          </div>
        )}

        {cartAllProduct?.map((product) => (
          <div
            className="col-8 border rounded d-flex gap-3"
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
          <div className="col-12">
            <h1 className="text-center fs-3">No Products Available in Cart</h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
