import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditMarket.css";

const marketData = [
  {
    id: 1,
    marketName: "Burhanpur Market",
    date: "2026-08-12",
    minimumPrice: "1000",
    currentPrice: "1700",
    maximumPrice: "2400",
    vehiclesIn: "193",
    vehiclesSold: "187",
    yesterdayMinimum: "981",
    yesterdayCurrent: "1651",
    yesterdayMaximum: "2301",
    todaysChange: "+49",
  },
  {
    id: 2,
    marketName: "Burhanpur Market",
    date: "2026-08-11",
    minimumPrice: "981",
    currentPrice: "1651",
    maximumPrice: "2301",
    vehiclesIn: "185",
    vehiclesSold: "180",
    yesterdayMinimum: "950",
    yesterdayCurrent: "1600",
    yesterdayMaximum: "2200",
    todaysChange: "+51",
  },
  {
    id: 3,
    marketName: "Burhanpur Market",
    date: "2026-08-10",
    minimumPrice: "950",
    currentPrice: "1600",
    maximumPrice: "2200",
    vehiclesIn: "178",
    vehiclesSold: "170",
    yesterdayMinimum: "920",
    yesterdayCurrent: "1550",
    yesterdayMaximum: "2150",
    todaysChange: "+50",
  },
];

function EditMarket() {
  const navigate = useNavigate();
  const { id } = useParams();

  const market = marketData.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState(
    market || {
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
    }
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Updated Market:", formData);

    // Backend PUT API will be connected later.
  };

  if (!market) {
    return (
      <div className="edit-market-page">
        <h1>Market Not Found</h1>

        <button
          type="button"
          className="cancel-market-button"
          onClick={() => navigate("/market")}
        >
          Back to Market Rates
        </button>
      </div>
    );
  }

  return (
    <div className="edit-market-page">

      <div className="edit-market-header">
        <div>
          <h1>Edit Market Rate</h1>

          <p>
            Update the market information
          </p>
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
            value={formData.todaysChange}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">

          <button
            type="submit"
            className="save-market-button"
          >
            Update Market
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

export default EditMarket;