import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditProduct.css";

// Temporary product data.
// Later this will come from your backend API.
const productData = {
  1: {
    headline: "केळी पिकासाठी विशेष खत",
    brandName: "UPL",

    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1574943320219-553eb213f72d",
        isMain: true,
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1523742813681-70b6f5b9e8f1",
        isMain: false,
      },
      {
        id: 3,
        url: "https://images.unsplash.com/photo-1599598425947-330a59a2f7b6",
        isMain: false,
      },
    ],

    marathiContent: `केळी पिकासाठी विशेष खत

उत्पादनाची माहिती

हे उत्पादन केळी पिकाच्या चांगल्या वाढीसाठी आणि निरोगी उत्पादनासाठी उपयुक्त आहे.

फायदे

• केळीच्या झाडांच्या वाढीस मदत करते.
• फळांची गुणवत्ता सुधारण्यास मदत करते.
• पिकाची एकूण उत्पादकता वाढवण्यास मदत करते.

वापरण्याची पद्धत

उत्पादनाचा वापर कृषी तज्ज्ञांच्या मार्गदर्शनानुसार करावा.

महत्त्वाची सूचना

उत्पादन वापरण्यापूर्वी लेबलवरील सूचना काळजीपूर्वक वाचाव्यात.`,

    showOnHomepage: true,
    showInSlider: true,
    displayOrder: 1,
    status: true,
  },

  2: {
    headline: "केळी पिकाच्या वाढीसाठी पोषक उत्पादन",
    brandName: "Tata",

    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e",
        isMain: true,
      },
      {
        id: 2,
        url: "https://images.unsplash.com/photo-1576856497337-4f2f5a6f6f5d",
        isMain: false,
      },
    ],

    marathiContent: `केळी पिकाच्या वाढीसाठी पोषक उत्पादन

उत्पादनाची माहिती

केळी पिकासाठी आवश्यक पोषक घटक उपलब्ध करून देण्यासाठी हे उत्पादन वापरले जाऊ शकते.

फायदे

• झाडांच्या निरोगी वाढीस मदत.
• पिकाची गुणवत्ता सुधारण्यास मदत.
• चांगल्या उत्पादनासाठी उपयुक्त.

वापरण्याची पद्धत

कृषी तज्ज्ञांच्या मार्गदर्शनानुसार वापर करावा.`,

    showOnHomepage: true,
    showInSlider: false,
    displayOrder: 2,
    status: true,
  },

  3: {
    headline: "केळी उत्पादन वाढवण्यासाठी विशेष उत्पादन",
    brandName: "IFFCO",

    images: [
      {
        id: 1,
        url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e",
        isMain: true,
      },
    ],

    marathiContent: `केळी उत्पादन वाढवण्यासाठी विशेष उत्पादन

या उत्पादनाची माहिती येथे लिहिली जाईल.`,

    showOnHomepage: false,
    showInSlider: false,
    displayOrder: 3,
    status: false,
  },
};

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const existingProduct = productData[id];

  const [formData, setFormData] = useState(
    existingProduct || {
      headline: "",
      brandName: "",
      marathiContent: "",
      showOnHomepage: false,
      showInSlider: false,
      displayOrder: "",
      status: true,
    }
  );

  const [images, setImages] = useState(
    existingProduct?.images || []
  );

  const [saveMessage, setSaveMessage] = useState("");

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (event) => {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // =========================
  // ADD IMAGES
  // =========================

  const handleImageChange = (event) => {
    const files = Array.from(
      event.target.files
    );

    const newImages = files.map(
      (file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        file,
        url: URL.createObjectURL(file),
        isMain: false,
      })
    );

    setImages((previous) => [
      ...previous,
      ...newImages,
    ]);

    event.target.value = "";
  };

  // =========================
  // SET MAIN IMAGE
  // =========================

  const setMainImage = (id) => {
    setImages((previous) =>
      previous.map((image) => ({
        ...image,
        isMain: image.id === id,
      }))
    );
  };

  // =========================
  // REMOVE IMAGE
  // =========================

  const removeImage = (id) => {
    setImages((previous) =>
      previous.filter(
        (image) => image.id !== id
      )
    );
  };

  // =========================
  // WORD COUNT
  // =========================

  const getWordCount = (text) => {
    if (!text.trim()) {
      return 0;
    }

    return text
      .trim()
      .split(/\s+/)
      .length;
  };

  // =========================
  // SAVE
  // =========================

  const handleSubmit = (event) => {
    event.preventDefault();

    const mainImage = images.find(
      (image) => image.isMain
    );

    const updatedProduct = {
      id,
      ...formData,
      mainImage,
      galleryImages: images.filter(
        (image) => !image.isMain
      ),
    };

    console.log(
      "Updated Product:",
      updatedProduct
    );

    // Backend PUT API will be connected later.
    // PUT /api/products/:id

    setSaveMessage(
      "✓ Product updated successfully"
    );

    setTimeout(() => {
      setSaveMessage("");
    }, 3000);
  };

  // =========================
  // PRODUCT NOT FOUND
  // =========================

  if (!existingProduct) {
    return (
      <div className="edit-product-not-found">

        <h1>
          Product Not Found
        </h1>

        <p>
          The product you are trying to edit
          does not exist.
        </p>

        <button
          type="button"
          onClick={() =>
            navigate("/products")
          }
        >
          Back to Products
        </button>

      </div>
    );
  }

  return (
    <div className="edit-product-page">

      {/* =========================
          HEADER
      ========================== */}

      <div className="edit-product-header">

        <div>
          <h1>
            Edit Product
          </h1>

          <p>
            Update product information
          </p>
        </div>

        <button
          type="button"
          className="back-products-button"
          onClick={() =>
            navigate("/products")
          }
        >
          ← Back to Products
        </button>

      </div>


      {/* =========================
          SUCCESS MESSAGE
      ========================== */}

      {saveMessage && (
        <div className="product-success-message">
          {saveMessage}
        </div>
      )}


      <form
        className="edit-product-form"
        onSubmit={handleSubmit}
      >

        {/* =========================
            PRODUCT INFORMATION
        ========================== */}

        <section className="edit-product-section">

          <div className="edit-section-heading">

            <h2>
              Product Information
            </h2>

            <p>
              Update product headline and
              brand name.
            </p>

          </div>


          <div className="edit-form-group">

            <label htmlFor="headline">
              Product Headline *
            </label>

            <input
              id="headline"
              name="headline"
              type="text"
              value={formData.headline}
              onChange={handleChange}
              required
            />

          </div>


          <div className="edit-form-group">

            <label htmlFor="brandName">
              Brand Name
            </label>

            <input
              id="brandName"
              name="brandName"
              type="text"
              value={formData.brandName}
              onChange={handleChange}
            />

          </div>

        </section>


        {/* =========================
            IMAGES
        ========================== */}

        <section className="edit-product-section">

          <div className="edit-section-heading">

            <h2>
              Product Images
            </h2>

            <p>
              Manage main product and
              result images.
            </p>

          </div>


          <label
            htmlFor="editProductImages"
            className="edit-image-upload-box"
          >

            <span className="edit-upload-icon">
              +
            </span>

            <strong>
              Add More Images
            </strong>

            <span>
              JPG, PNG or WEBP
            </span>

          </label>


          <input
            id="editProductImages"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            hidden
            onChange={handleImageChange}
          />


          {images.length > 0 && (

            <div className="edit-image-gallery">

              {images.map((image) => (

                <div
                  className="edit-image-card"
                  key={image.id}
                >

                  <img
                    src={image.url}
                    alt={formData.headline}
                  />


                  {image.isMain && (
                    <span className="edit-main-image-badge">
                      Main Image
                    </span>
                  )}


                  <div className="edit-image-actions">

                    <button
                      type="button"
                      onClick={() =>
                        setMainImage(image.id)
                      }
                    >
                      Set Main
                    </button>

                    <button
                      type="button"
                      className="remove-edit-image"
                      onClick={() =>
                        removeImage(image.id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>


        {/* =========================
            MARATHI CONTENT
        ========================== */}

        <section className="edit-product-section">

          <div className="edit-section-heading">

            <h2>
              मराठी उत्पादन माहिती
            </h2>

            <p>
              उत्पादनाची माहिती तुमच्या
              पद्धतीने संपादित करा.
            </p>

          </div>


          <div className="edit-content-editor">

            <textarea
              id="marathiContent"
              name="marathiContent"
              rows="20"
              value={formData.marathiContent}
              onChange={handleChange}
              placeholder="उत्पादनाची सविस्तर माहिती लिहा..."
            />

            <div className="edit-word-counter">
              {getWordCount(
                formData.marathiContent
              )}
              {" "}
              / 1000 words
            </div>

          </div>

        </section>


        {/* =========================
            HOMEPAGE SETTINGS
        ========================== */}

        <section className="edit-product-section">

          <div className="edit-section-heading">

            <h2>
              Homepage Settings
            </h2>

            <p>
              Control product visibility.
            </p>

          </div>


          <label className="edit-checkbox-row">

            <input
              type="checkbox"
              name="showOnHomepage"
              checked={
                formData.showOnHomepage
              }
              onChange={handleChange}
            />

            <span>
              Show on Homepage
            </span>

          </label>


          <label className="edit-checkbox-row">

            <input
              type="checkbox"
              name="showInSlider"
              checked={
                formData.showInSlider
              }
              onChange={handleChange}
            />

            <span>
              Show in Product Slider
            </span>

          </label>


          <div className="edit-form-group display-order">

            <label htmlFor="displayOrder">
              Display Order
            </label>

            <input
              id="displayOrder"
              name="displayOrder"
              type="number"
              min="1"
              value={
                formData.displayOrder
              }
              onChange={handleChange}
            />

          </div>


          <label className="edit-checkbox-row">

            <input
              type="checkbox"
              name="status"
              checked={formData.status}
              onChange={handleChange}
            />

            <span>
              Product Active
            </span>

          </label>

        </section>


        {/* =========================
            ACTIONS
        ========================== */}

        <div className="edit-product-actions">

          <button
            type="submit"
            className="update-product-button"
          >
            Update Product
          </button>


          <button
            type="button"
            className="cancel-edit-button"
            onClick={() =>
              navigate("/products")
            }
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditProduct;