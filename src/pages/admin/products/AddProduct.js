import React, { useContext, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import LeftBoard from "../../../components/admin/LeftBoard";
import styles from "../../../styles/addProduct.module.css";
import axiosInstance from "../../../context/axiosInstance";

const {
  mainCont,
  tit,
  cont,
  left,
  right,
  input,
  textarea,
  fileinput,
  select,
  sendbutton,
  error,
} = styles;

const productTypes = {
  Laptop: [
    "processor",
    "ram",
    "storage",
    "display",
    "graphicsCard",
    "batteryLife",
    "ports",
    "weight",
  ],
  Screen: [
    "size",
    "resolution",
    "panelType",
    "refreshRate",
    "responseTime",
    "ports",
  ],
  PC: [
    "processor",
    "ram",
    "storage",
    "graphicsCard",
    "motherboard",
    "powerSupply",
    "caseType",
  ],
  HandsFree: [
    "connectionType",
    "microphone",
    "noiseCancellation",
    "driverSize",
  ],
  Accessory: ["compatibility"],
};

const AddProduct = () => {
  const navigate = useNavigate();
  // const { auth } = useContext(User);
  const { auth, isRefreshing, error } = useSelector((state) => state.auth);
  const accessToken = auth?.accessToken;
  console.log("add pro :", accessToken);

  const [form, setForm] = useState({
    productType: "",
    name: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stockQuantity: "",
    warranty: "",
    //////////////////////
    processor: "",
    ram: "",
    storage: "",
    display: "",
    graphicsCard: "",
    batteryLife: "",
    ports: "",
    weight: "",
    size: "",
    resolution: "",
    panelType: "",
    refreshRate: "",
    responseTime: "",
    motherboard: "",
    powerSupply: "",
    caseType: "",
    connectionType: "",
    microphone: false,
    noiseCancellation: false,
    driverSize: "",
    compatibility: "",
  });

  const [photos, setPhotos] = useState([]);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [dataError, setDataError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      if (!accessToken) {
        setDataError("No authentication token available.");
        setDataLoading(false);
        return;
      }
      setDataLoading(true);
      try {
        const [catRes, brandRes] = await Promise.all([
          axiosInstance.get(`/api/categories`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          }),
          axiosInstance.get(`/api/brands`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          }),
        ]);
        setCategories(catRes.data?.data || catRes.data || []);
        setBrands(brandRes.data?.data || brandRes.data || []);
      } catch (err) {
        setDataError("Failed to load initial data.");
        console.error(err);
      } finally {
        setDataLoading(false);
      }
    };
    fetchData();
  }, [accessToken]);

  const handleChangeForm = (e) => {
    const { name, value, type, checked } = e.target;

    const newValue = type === "checkbox" ? checked : value;

    setForm((prevForm) => ({ ...prevForm, [name]: newValue }));
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    setPhotos(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setApiError("");

    const formData = new FormData();

    formData.append("productType", form.productType);
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("brand", form.brand);
    formData.append("stockQuantity", form.stockQuantity);
    formData.append("warranty", form.warranty);

    if (form.productType && productTypes[form.productType]) {
      productTypes[form.productType].forEach((field) => {
        formData.append(field, form[field]);
      });
    }

    photos.forEach((photo) => {
      formData.append("images", photo);
    });

    try {
      await axiosInstance.post(`/api/products`, formData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setForm({
        productType: "",
        name: "",
        description: "",
        price: "",
        category: "",
        brand: "",
        stockQuantity: "",
        warranty: "",
        /////////////////////
        processor: "",
        ram: "",
        storage: "",
        display: "",
        graphicsCard: "",
        batteryLife: "",
        ports: "",
        weight: "",
        size: "",
        resolution: "",
        panelType: "",
        refreshRate: "",
        responseTime: "",
        motherboard: "",
        powerSupply: "",
        caseType: "",
        connectionType: "",
        microphone: false,
        noiseCancellation: false,
        driverSize: "",
        compatibility: "",
      });
      setPhotos([]);
      setErrors({});
      const fileInput = document.getElementById("photos");
      if (fileInput) {
        fileInput.value = null;
      } else {
        console.warn(
          "Could not find the file input element with id 'photos' to reset."
        );
      }
      navigate("/productslist");
    } catch (err) {
      if (err.response?.data?.errors) {
        setApiError(
          `Validation failed: ${err.response.data.errors.join(", ")}`
        );
      } else {
        setApiError(err.response?.data?.message || "Failed to create product.");
      }
      console.error("Product creation failed:", err.response || err);
    } finally {
      setIsLoading(false);
    }
  };

  const renderDynamicFields = () => {
    if (!form.productType || !productTypes[form.productType]) {
      return null;
    }

    const fields = productTypes[form.productType];

    return fields.map((field) => {
      if (field === "microphone" || field === "noiseCancellation") {
        return (
          <div key={field}>
            <label>
              <input
                type="checkbox"
                name={field}
                checked={form[field]}
                onChange={handleChangeForm}
              />
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
          </div>
        );
      }
      if (field === "connectionType") {
        return (
          <div key={field}>
            <select
              className={select}
              name={field}
              value={form[field]}
              onChange={handleChangeForm}
            >
              <option value="">Select Connection Type</option>
              <option value="Wired">Wired</option>
              <option value="Wireless">Wireless</option>
              <option value="True Wireless">True Wireless</option>
            </select>
          </div>
        );
      }

      return (
        <div key={field}>
          <input
            className={input}
            type="text"
            name={field}
            value={form[field]}
            onChange={handleChangeForm}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)} // e.g., "Processor"
          />
        </div>
      );
    });
  };

  return (
    <div className={mainCont}>
      <h2 className={tit}>Admin Add Product</h2>
      <div className={cont}>
        <div className={left}>
          <LeftBoard />
        </div>
        <div className={right}>
          {dataLoading && <p>Loading...</p>}
          {dataError && <p className={error}>{dataError}</p>}
          {!dataLoading && !dataError && (
            <form onSubmit={handleSubmit}>
              <div>
                <select
                  className={select}
                  name="productType"
                  value={form.productType}
                  onChange={handleChangeForm}
                  required
                >
                  <option value="">Select Product Type</option>
                  {Object.keys(productTypes).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <input
                  className={input}
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChangeForm}
                  placeholder="Product name"
                />
              </div>
              <div>
                <textarea
                  className={textarea}
                  name="description"
                  value={form.description}
                  onChange={handleChangeForm}
                  placeholder="Product description"
                />
              </div>
              <div>
                <input
                  className={input}
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChangeForm}
                  placeholder="Price"
                />
              </div>
              <div>
                <input
                  className={input}
                  type="number"
                  name="stockQuantity"
                  value={form.stockQuantity}
                  onChange={handleChangeForm}
                  placeholder="Stock Quantity"
                />
              </div>
              <div>
                <input
                  className={input}
                  type="text"
                  name="warranty"
                  value={form.warranty}
                  onChange={handleChangeForm}
                  placeholder="Warranty"
                />
              </div>
              <div>
                <select
                  className={select}
                  name="category"
                  value={form.category}
                  onChange={handleChangeForm}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  className={select}
                  name="brand"
                  value={form.brand}
                  onChange={handleChangeForm}
                >
                  <option value="">Select a brand</option>
                  {brands.map((b) => (
                    <option key={b._id} value={b._id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <hr />
              <h4 style={{ textAlign: "center", margin: "1rem 0" }}>
                Product Specifics
              </h4>

              {renderDynamicFields()}

              <hr />

              <div>
                <input
                  className={fileinput}
                  type="file"
                  id="photos"
                  name="images"
                  multiple
                  onChange={handleFileChange}
                />
              </div>

              {apiError && <p className={error}>{apiError}</p>}
              <button className={sendbutton} type="submit" disabled={isLoading}>
                {isLoading ? "Adding..." : "Add Product"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
