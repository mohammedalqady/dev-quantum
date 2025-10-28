import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../../store/Slice/ProductSlice";

import Slider1 from "../../components/slider/Slider1";
import { addToCart, removeFromCart } from "../../store/Slice/CartSlice";
import { Link } from "react-router-dom";

import cart from "../../assets/cart.png";
import LapDemo from "../../components/products/LapDemo";

import Group2In1 from "../../components/home/Group2In1";

import styles from "../../styles/homePage.module.css";
import GroupGaming from "../../components/home/GroupGaming";
import GroupEconomic from "../../components/home/GroupEconomic";
import GroupWorkstation from "../../components/home/GroupWorkstation";
import GrouptitleBusiness from "../../components/grouptitles/GrouptitleBusiness";
const { main, firstcont, secndcont } = styles;

const HomePage = () => {
  // const googleMapsApiKey = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with your API key
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);
  console.log(items);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  // if (status === "loading") return <div>Loading...</div>;
  // if (error) return <div>Error: {error}</div>;

  const accessToken = useSelector((state) => state.auth.auth.accessToken);
  console.log("Token in home:", accessToken);

  return (
    <div className={main}>
      <div className={firstcont}>
        <Slider1 />
      </div>

      {/*  */}
      <GroupGaming />
      <Group2In1 />
      <GroupWorkstation />
      <GroupEconomic />
      <GrouptitleBusiness />
      {/*  */}

      <div className={secndcont}>
        <LapDemo />
      </div>
    </div>
  );
};

export default HomePage;
{
  /* <button onClick={() => dispatch(removeFromCart(product.id))}>
Remove From Cart
</button> */
}
