import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProducts } from "../../store/Slice/ProductSlice";
import { addToCart } from "../../store/Slice/CartSlice";
import { removeFromCart } from "../../store/Slice/CartSlice";

import styles from "../../styles/productDetailse.module.css";
const {
  mainCont,
  cont,
  imagespart,
  imageListContainer,
  proImg,
  placeholderImage,
  detailspart,
  proNam,
  proDis,
  data,
  cartpart,
  addButton,
  removeButton,
  secndcont,
} = styles;

const ProductDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const product = items.find((p) => {
    return p._id === id;
  });

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };
  const handleRemoveFromCart = () => {
    if (product) {
      dispatch(removeFromCart(product));
    }
  };

  if (status === "loading") {
    return <div>Loading product details...</div>;
  }
  if (status === "failed") {
    return <div>Error: {error || "Could not load product."}</div>;
  }
  if (status === "succeeded" && !product) {
    return <div>Product not found</div>;
  }
  if (!product) {
    return null;
  }

  return (
    <div className={mainCont}>
      <div className={cont}>
        <div className={imagespart}>
          {product.images?.length > 0 ? (
            product.images.map((image, index) => (
              <img
                key={image.public_id || index}
                src={image.imageUrl}
                // alt={`${product.name} - Image ${index + 1}`}
                className={proImg}
              />
            ))
          ) : (
            <div className={placeholderImage}>No Image</div>
          )}
        </div>
        <div className={detailspart}>
          <h3 className={proNam}>{product.name}</h3>
          <p className={proDis}>{product.description}</p>

          {/* عرض الخصائص الديناميكية إذا كانت موجودة */}
          {product.processor && (
            <p className={data}>
              <span>Processor :</span> {product.processor}
            </p>
          )}
          {product.ram && (
            <p className={data}>
              <span>RAM :</span> {product.ram}
            </p>
          )}
          {product.graphicsCard && (
            <p className={data}>
              <span>GraphicsCard :</span> {product.graphicsCard}
            </p>
          )}
          {product?.display && (
            <p className={data}>
              <span>Display :</span> {product.display}
            </p>
          )}
          {product.storage && (
            <p className={data}>
              <span>Storage :</span> {product.storage}
            </p>
          )}
          {product.batteryLife && (
            <p className={data}>
              <span>BatteryLife :</span> {product.batteryLife}
            </p>
          )}
          {product.ports && (
            <p className={data}>
              <span>ports :</span> {product.ports}
            </p>
          )}
          {product.motherboard && (
            <p className={data}>
              <span>Motherboard :</span> {product.motherboard}
            </p>
          )}
          {product.powerSupply && (
            <p className={data}>
              <span>PowerSupply :</span> {product.powerSupply}
            </p>
          )}
          {product.caseType && (
            <p className={data}>
              <span>CaseType :</span> {product.caseType}
            </p>
          )}
          {product.size && (
            <p className={data}>
              <span>Screen Size :</span> {product.size}
            </p>
          )}
          {product.resolution && (
            <p className={data}>
              <span>Screen Resolution :</span> {product.resolution}
            </p>
          )}
          {product.panelType && (
            <p className={data}>
              <span> PanelType :</span> {product.panelType}
            </p>
          )}
          {product.refreshRate && (
            <p className={data}>
              <span> RefreshRate :</span> {product.refreshRate}
            </p>
          )}
          {product.responseTime && (
            <p className={data}>
              <span> ResponseTime :</span> {product.responseTime}
            </p>
          )}
          {product.compatibility && (
            <p className={data}>
              <span> Compatibility :</span> {product.compatibility}
            </p>
          )}
          {product.enum && (
            <p className={data}>
              <span> Enum :</span> {product.enum}
            </p>
          )}
          {product.microphone && (
            <p className={data}>
              <span> Microphone :</span> {product.microphone}
            </p>
          )}
          {product.driverSize && (
            <p className={data}>
              <span> DriverSize :</span> {product.driverSize}
            </p>
          )}
          {/* {product.stockQuantity && (
            <p className={data}>
              <span>StockQuantity :</span> {product.stockQuantity}
            </p>
          )} */}
          {/* {product.ratings && (
            <p className={data}>
              <span>ratings :</span> {product.ratings}
            </p>
          )} */}
          {/* {product.reviews && (
            <p className={data}>
              <span>reviews :</span> {product.reviews}
            </p>
          )} */}
          {product.weight && (
            <p className={data}>
              <span>Weight :</span> {product.weight}
            </p>
          )}
          {product.warranty && (
            <p  className={data}>
              <span>Warranty :</span> {product.warranty}
            </p>
          )}
        </div>
        <div className={cartpart}>
          <p  className={data}>
            <span>Price :</span> ${product.price}
          </p>
          <button className={addButton} onClick={handleAddToCart}>Add to Cart</button>
          <button className={removeButton} onClick={handleRemoveFromCart}>Remove From Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
