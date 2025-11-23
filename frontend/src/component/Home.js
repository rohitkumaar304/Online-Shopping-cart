import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import API_BASE_URL from "../config/api";

const Home = ({ onAddToCart }) => {
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/products`);
      setProductList(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
      setLoading(false);
    }
  };

  const handleAddToCart = async (id) => {
    try {
      await onAddToCart(id);
      toast.success("Product Added Successfully !");
    } catch (error) {
      toast.error("Failed to add product to cart");
    }
  };

  if (loading) {
    return (
      <div className="container-fluid px-5 py-5" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <div className="text-center d-flex align-items-center justify-content-center" style={{ minHeight: '400px' }}>
          <div>
            <div className="spinner-border text-success" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <h3 className="mt-3">Loading products...</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-5 py-4" style={{ minHeight: 'calc(100vh - 80px)' }}>
      <div className="row gap-4 justify-content-center">
        <Toaster />
        {productList?.map((product, index) => {
          return (
            <div className="col-2 border rounded mt-2" key={product?.id}>
              <div className="d-flex justify-content-center p-2">
                <img src={product?.img} alt="" className="product-size" />
              </div>
              <div className="py-2">
                <div className="d-flex justify-content-between px-2">
                  <p className="m-0 font-bold font-size-12">{product?.brand}</p>
                  <p className="m-0 font-bold font-size-12">{product?.model}</p>
                </div>
                <div className=" px-2">
                  <p className="m-0">
                    <span className="font-bold">₹</span> {product?.price}
                  </p>
                  <p className="m-0 text-hiding">{product?.space}</p>
                </div>
                <div className="px-2 mt-1">
                  <button
                    className="btn btn-success p-1 w-100"
                    onClick={() => handleAddToCart(product?.id)}
                  >
                    AddToCart
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
