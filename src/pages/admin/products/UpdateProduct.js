import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axiosInstance from "../../../context/axiosInstance";
import LeftBoard from "../../../components/admin/LeftBoard";

import styles from "../../../styles/updateProduct.module.css";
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

const UpdateProduct = () => {
  const { id } = useParams(); // 1. الحصول على ID المنتج من الرابط
  const navigate = useNavigate();
  // const { auth } = useContext(User);
  const { auth } = useSelector((state) => state.auth);
  const accessToken = auth?.accessToken;

  // الحالة الأولية للنموذج (يجب أن تحتوي على جميع الحقول الممكنة)
  const [form, setForm] = useState({
    productType: "",
    name: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    stockQuantity: "",
    warranty: "",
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
  const [existingImages, setExistingImages] = useState([]); // حالة لعرض الصور الحالية
  const [isLoading, setIsLoading] = useState(true); // ابدأ بـ true لجلب البيانات
  const [apiError, setApiError] = useState("");
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // --- 2. جلب بيانات المنتج المحدد عند تحميل الصفحة ---
  useEffect(() => {
    if (!accessToken || !id) {
      setApiError("Missing ID or token.");
      setIsLoading(false);
      return;
    }

    const fetchProductData = async () => {
      setIsLoading(true);
      try {
        // جلب بيانات المنتج والفئات والعلامات التجارية بالتوازي
        const [productRes, catRes, brandRes] = await Promise.all([
          axiosInstance.get(`/api/products/${id}`), // لا يحتاج توكن إذا كان المسار عامًا
          axiosInstance.get(`/api/categories`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          }),
          axiosInstance.get(`/api/brands`, {
            headers: { Authorization: `Bearer ${accessToken}` },
          }),
        ]);

        const productData = productRes.data.data;

        // ملء النموذج بالبيانات الحالية للمنتج
        const populatedForm = { ...form }; // ابدأ بنسخة من الحالة الأولية
        for (const key in productData) {
          if (key in populatedForm) {
            // تعامل مع الحقول المتداخلة مثل category و brand
            if (key === "category" || key === "brand") {
              populatedForm[key] = productData[key]?._id || "";
            } else {
              populatedForm[key] = productData[key];
            }
          }
        }
        setForm(populatedForm);

        setExistingImages(productData.images || []);
        setCategories(catRes.data?.data || catRes.data || []);
        setBrands(brandRes.data?.data || brandRes.data || []);
      } catch (err) {
        setApiError("Failed to load product data. The product may not exist.");
        console.error("Error fetching data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductData();
  }, [id, accessToken]); // الاعتماديات الصحيحة

  // دالة لمعالجة تغييرات حقول النموذج
  const handleChangeForm = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    setForm((prevForm) => ({ ...prevForm, [name]: newValue }));
  };

  // دالة لمعالجة تغييرات حقل الملفات
  const handleFileChange = (e) => {
    setPhotos(Array.from(e.target.files));
  };

  // --- 3. تعديل دالة handleSubmit لإرسال طلب PUT ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setApiError("");

    const formData = new FormData();

    // إضافة جميع الحقول من الحالة إلى FormData
    // هذا يضمن إرسال جميع البيانات المحدثة
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    // إضافة الصور الجديدة فقط إذا قام المستخدم باختيارها
    if (photos.length > 0) {
      photos.forEach((photo) => {
        formData.append("images", photo);
      });
    }

    try {
      // استخدم axios.put والمسار الصحيح مع ID المنتج
      await axiosInstance.put(`/api/products/${id}`, formData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      alert("Product updated successfully!");
      navigate("/productslist"); // العودة إلى قائمة المنتجات
    } catch (err) {
      setApiError(err.response?.data?.message || "Failed to update product.");
      console.error("Product update failed:", err.response || err);
    } finally {
      setIsLoading(false);
    }
  };

  // دالة لعرض الحقول الديناميكية
  const renderDynamicFields = () => {
    // if (!form.productType || !productTypes[form.productType]) return null;
    const fields = productTypes[form.productType];
    // ... (AddProduct)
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
      // الحقول النصية العادية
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
      <h2 className={tit}>Admin Update Product</h2>
      <div className={cont}>
        <div className={left}>
          <LeftBoard />
        </div>
        <div className={right}>
          {isLoading && <p>Loading product data...</p>}
          {apiError && <p className={error}>{apiError}</p>}

          {!isLoading && !apiError && (
            <form onSubmit={handleSubmit}>
              {/* --- 4. عرض الصور الحالية --- */}
              {existingImages.length > 0 && (
                <div style={{ marginBottom: "20px" }}>
                  <p>
                    <b>Existing Images:</b>
                  </p>
                  <div
                    style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
                  >
                    {existingImages.map((img) => (
                      <img
                        key={img.public_id}
                        src={img.imageUrl}
                        alt="Existing product"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    ))}
                  </div>
                  <hr style={{ marginTop: "20px" }} />
                  <p>
                    <i>Upload new images (this will replace the old ones)</i>
                  </p>
                </div>
              )}

              <div>
                <label>Product Type</label>
                <select
                  className={select}
                  name="productType"
                  value={form.productType}
                  onChange={handleChangeForm}
                  required
                  // تعطيل الحقل بعد جلبه لمنع تغيير نوع المنتج الأساسي
                  disabled
                >
                  <option value="">Select Product Type</option>
                  {Object.keys(productTypes).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <small>
                  <i>Product type cannot be changed after creation.</i>
                </small>
              </div>

              <hr />

              {/* --- 2. الحقول الأساسية المشتركة بين جميع المنتجات --- */}
              <div>
                <label>Product Name</label>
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
                <label>Description</label>
                <textarea
                  className={textarea}
                  name="description"
                  value={form.description}
                  onChange={handleChangeForm}
                  placeholder="Product description"
                />
              </div>

              <div>
                <label>Price</label>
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
                <label>Stock Quantity</label>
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
                <label>Warranty</label>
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
                <label>Category</label>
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
                <label>Brand</label>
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

              {/* --- 3. عرض الحقول الديناميكية هنا --- */}
              {/* هذه الدالة ستعرض الحقول الصحيحة بناءً على productType */}
              {renderDynamicFields()}

              <hr />

              {/* --- 4. حقل رفع الصور --- */}
              <div>
                <label>Upload New Images</label>
                <input
                  className={fileinput}
                  type="file"
                  id="images" // تأكد من وجود الـ ID
                  name="images"
                  multiple
                  onChange={handleFileChange}
                />
              </div>

              {apiError && <p className={error}>{apiError}</p>}

              <button className={sendbutton} type="submit" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update Product"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateProduct;
