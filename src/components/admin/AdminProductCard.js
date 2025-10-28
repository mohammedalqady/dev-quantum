import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../store/Slice/ProductSlice";
import { Link } from "react-router-dom";
import update from "../../assets/updateIcon.png";
import deleteI from "../../assets/deleteicon.png";

import styles from "../../styles/homePage.module.css";
const {
  showshop,
  cardCont,
  card,
  cardimg,
  cardtitle,
  carddescription,
  cardprice,
  updateicon,
  cartbutton,
  deleteicon,
} = styles;

const AdminProductCard = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  console.log(items);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);
  return (
    <div className={showshop}>
      {Array.isArray(items) &&
        items.map((product) => (
          <div key={product.id} className={cardCont}>
            <div className={card}>
              <Link to={`/product/${product.id}`}>
                <img
                  className={cardimg}
                  src={product.images[0].imageUrl}
                  alt=""
                />
              </Link>
              <h5 className={carddescription}>{product.description}</h5>
              <h5 className={cardtitle}>{product.name}</h5>
              <p className={cardprice}>
                {product.price}
                <span>AED</span>
              </p>
              <Link to="/updateproduct">
                <img className={updateicon} src={update} />
              </Link>
            </div>
            <div
              className={cartbutton}
              //   onClick={() => dispatch(addToCart(product))}
            >
              <img
                // onClick={deletefunc}
                className={deleteicon}
                src={deleteI}
                alt=""
              />
            </div>
          </div>
        ))}
    </div>
  );
};

export default AdminProductCard;
