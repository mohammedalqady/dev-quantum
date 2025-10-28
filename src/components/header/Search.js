import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";

import { Link } from "react-router-dom";
import styles from "../../styles/search.module.css";
const {
  inputSearchCon,
  inputSearch,
  searchResults,
  nullsearchResults,
  imgsearch,
} = styles;

const Search = () => {
  const { items: products, status } = useSelector((state) => state.products);

  const [searchInput, setSearchInput] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  const searchRef = useRef(null);

  useEffect(() => {
    if (searchInput.trim() === "") {
      //setFilteredProducts(products); // Show all products if search is empty
      setFilteredProducts([]); // Clear filtered products when search is empty
    } else {
      const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(searchInput.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchInput, products]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchInput(""); // Clear search input
        setFilteredProducts([]); // Clear filtered products
      }
    };

    // Add event listener for clicks
    document.addEventListener("mousedown", handleClickOutside);

    // Cleanup event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle search input change
  const handleSearch = (e) => {
    setSearchInput(e.target.value);
  };

  // Handle item click to clear search
  const handleItemClick = () => {
    setSearchInput(""); // Clear search input
    setFilteredProducts([]); // Clear filtered products
  };

  return (
    <div className={inputSearchCon} ref={searchRef}>
      <input
        className={inputSearch}
        type="text"
        onChange={handleSearch}
        value={searchInput}
        placeholder="search"
        aria-label="Search products"
      />
      {status === "loading" && <div>Loading...</div>}
      {status === "failed" && <div>Error loading products</div>}
      {status === "succeeded" && (
        <div className={searchInput ? searchResults : nullsearchResults}>
          {searchInput.trim() && filteredProducts.length === 0 && (
            <div>No results found</div>
          )}
          {filteredProducts.map((product) => (
            <div key={product.id}>
              <Link to={`/product/${product._id}`} onClick={handleItemClick}>
                <img
                  className={imgsearch}
                  src={product.images[0].imageUrl}
                  alt=""
                />
                {product.name}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
