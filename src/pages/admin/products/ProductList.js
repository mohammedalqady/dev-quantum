import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../../../context/axiosInstance";
import { useSelector, useDispatch } from "react-redux";
import editIcon from "../../../assets/updateIcon.png";
import deletIcon from "../../../assets/deleteicon.png";

import styles from "../../../styles/productlist.module.css";

const {
  confirm,
  confirmCont,
  confirmMessage1,
  confirmMessage2,
  confirmButtons,
  confirmYes,
  confirmNo,
  mainCont,
  header,
  dachButton,
  tit,
  addButton,
  cont,
  productItem,
  productDetails,
  productImage,
  productName,
  buttonGroup,
  editButton,
  editIc,
  deleteButton,
  deletIc,
} = styles;

const ConfirmationDialog = ({ message1, message2, onConfirm, onCancel }) => (
  <div className={confirm}>
    <div className={confirmCont}>
      <p className={confirmMessage1}>{message1}</p>
      <p className={confirmMessage2}>{message2}</p>
      <div className={confirmButtons}>
        <button onClick={onConfirm} className={confirmYes}>
          Yes, Delete
        </button>
        <button onClick={onCancel} className={confirmNo}>
          Cancel
        </button>
      </div>
    </div>
  </div>
);

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [productToDelete, setProductToDelete] = useState(null);

  // const { auth } = useContext(User);
  const { auth } = useSelector((state) => state.auth);
  const accessToken = auth?.accessToken;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(`/api/products`);
        setProducts(response.data.data || response.data || []);
      } catch (err) {
        setError("Failed to fetch products.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleOpenConfirmation = (productId) => {
    setProductToDelete(productId); // قم بتعيين ID المنتج الذي نريد حذفه
  };

  const handleCloseConfirmation = () => {
    setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    try {
      await axiosInstance.delete(`/api/products/${productToDelete}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      // تحديث واجهة المستخدم فورًا
      setProducts((prevProducts) =>
        prevProducts.filter((p) => p._id !== productToDelete)
      );
    } catch (err) {
      setError("Failed to delete product. Please try again.");
      console.error("Delete error:", err.response || err);
    } finally {
      handleCloseConfirmation();
    }
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className={mainCont}>
      {productToDelete && (
        <ConfirmationDialog
          message1="Are you sure you want to delete this product?"
          message2="This action cannot be undone."
          onConfirm={handleConfirmDelete}
          onCancel={handleCloseConfirmation}
        />
      )}

      <div className={header}>
        <Link to="/dashboard" className={dachButton}>
          Admin Dashboard
        </Link>
        <h2 className={tit}>Product Management</h2>
        <Link to="/addproduct" className={addButton}>
          Add New Product
        </Link>
      </div>

      <div className={cont}>
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product._id} className={productItem}>
              <div className={productDetails}>
                <img
                  src={product.images?.[0]?.imageUrl}
                  alt={product.name}
                  className={productImage}
                />
                <span className={productName}>{product.name}</span>
              </div>
              <div className={buttonGroup}>
                <Link
                  to={`/updateproduct/${product._id}`}
                  className={editButton}
                >
                  <img src={editIcon} className={editIc} alt="Edit" />
                  Update
                </Link>
                <button
                  onClick={() => handleOpenConfirmation(product._id)}
                  className={deleteButton}
                >
                  <img src={deletIcon} className={deletIc} alt="Delete" />
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found. Add one to get started!</p>
        )}
      </div>
    </div>
  );
};

export default ProductList;
