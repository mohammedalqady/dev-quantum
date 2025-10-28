import React from "react";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../store/Slice/ProductSlice";
import { addToCart, removeFromCart } from "../../store/Slice/CartSlice";
import { Link } from "react-router-dom";

import cart from "../../assets/cart.png";
import GrouptitleGaming from "../grouptitles/GrouptitleGaming";

import styles from "../../styles/groupLaptop.module.css";
import GrouptitleEconomic from "../grouptitles/GrouptitleEconomic";
const {
  showshop,
  cardCont,
  card,
  cardimg,
  cardtitle,
  carddescription,
  cardprice,
  cartbutton,
  carticon,
} = styles;

const GroupEconomic = () => {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  console.log(items);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <div>
      <GrouptitleEconomic />
      <div className={showshop}>
        {Array.isArray(items) &&
          items
            .filter((product) => product.description === "economic laptop")
            .map((product) => (
              <div key={product.id} className={cardCont}>
                <div className={card}>
                  <Link to={`/product/${product._id}`}>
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
                </div>
                <div
                  className={cartbutton}
                  onClick={() => dispatch(addToCart(product))}
                >
                  <img className={carticon} src={cart} alt="" />
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default GroupEconomic;
