import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddMarket.css";

function AddMarket() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    marketName: "",
    date: "",
    minimumPrice: "",
    currentPrice: "",
    maximumPrice: "",
    vehiclesIn: "",
    vehiclesSold: "",
    yesterdayMinimum: "",
    yesterdayCurrent: "",
    yesterdayMaximum: "",
    todaysChange: "",
    receiptImage: null,
  });

  const handleChange = (event) => {
    const { name, value, files } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Market Data:", formData);

    // Backend connection will be added later.
  };

  return (
    <div className="add-market-page">

      <div className="add-market-header">
        <div>
          <h1>Add Market Rate</h1>
          <p>Add today's banana market information</p>
        </div>
      </div>

      <form
        className="market-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">
          <label htmlFor="marketName">
            Market Name
          </label>

          <input
            id="marketName"
            name="marketName"
            type="text"
            placeholder="Enter market name"
            value={formData.marketName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">
            Date
          </label>

          <input
            id="date"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="minimumPrice">
              Minimum Price
            </label>

            <input
              id="minimumPrice"
              name="minimumPrice"
              type="number"
              placeholder="₹1000"
              value={formData.minimumPrice}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="currentPrice">
              Current Price
            </label>

            <input
              id="currentPrice"
              name="currentPrice"
              type="number"
              placeholder="₹1700"
              value={formData.currentPrice}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="maximumPrice">
              Maximum Price
            </label>

            <input
              id="maximumPrice"
              name="maximumPrice"
              type="number"
              placeholder="₹2400"
              value={formData.maximumPrice}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="vehiclesIn">
              Vehicles In
            </label>

            <input
              id="vehiclesIn"
              name="vehiclesIn"
              type="number"
              placeholder="193"
              value={formData.vehiclesIn}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="vehiclesSold">
              Vehicles Sold
            </label>

            <input
              id="vehiclesSold"
              name="vehiclesSold"
              type="number"
              placeholder="187"
              value={formData.vehiclesSold}
              onChange={handleChange}
            />
          </div>

        </div>

        <h2 className="form-section-title">
          Yesterday's Market
        </h2>

        <div className="form-row">

          <div className="form-group">
            <label htmlFor="yesterdayMinimum">
              Yesterday Minimum
            </label>

            <input
              id="yesterdayMinimum"
              name="yesterdayMinimum"
              type="number"
              value={formData.yesterdayMinimum}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="yesterdayCurrent">
              Yesterday Current
            </label>

            <input
              id="yesterdayCurrent"
              name="yesterdayCurrent"
              type="number"
              value={formData.yesterdayCurrent}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="yesterdayMaximum">
              Yesterday Maximum
            </label>

            <input
              id="yesterdayMaximum"
              name="yesterdayMaximum"
              type="number"
              value={formData.yesterdayMaximum}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="form-group">
          <label htmlFor="todaysChange">
            Today's Change
          </label>

          <input
            id="todaysChange"
            name="todaysChange"
            type="text"
            placeholder="Example: +₹49"
            value={formData.todaysChange}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="receiptImage">
            Receipt Image
          </label>

          <input
            id="receiptImage"
            name="receiptImage"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="save-market-button"
          >
            Save Market Rate
          </button>

          <button
            type="button"
            className="cancel-market-button"
            onClick={() => navigate("/market")}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddMarket;