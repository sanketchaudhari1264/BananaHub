import "./MarketRates.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function MarketRates() {
  const navigate = useNavigate();

  const [marketRates, setMarketRates] = useState([
    {
      id: 1,
      date: "12 Aug 2026",
      market: "Burhanpur",
      minimum: 1000,
      current: 1700,
      maximum: 2400,
      vehicles: 193,
    },
    {
      id: 2,
      date: "11 Aug 2026",
      market: "Burhanpur",
      minimum: 981,
      current: 1651,
      maximum: 2301,
      vehicles: 185,
    },
    {
      id: 3,
      date: "10 Aug 2026",
      market: "Burhanpur",
      minimum: 950,
      current: 1600,
      maximum: 2200,
      vehicles: 178,
    },
  ]);

  const [selectedMarket, setSelectedMarket] = useState(null);

  const handleDeleteClick = (market) => {
    setSelectedMarket(market);
  };

  const handleCancelDelete = () => {
    setSelectedMarket(null);
  };

  const handleConfirmDelete = () => {
    setMarketRates((previousMarkets) =>
      previousMarkets.filter(
        (market) => market.id !== selectedMarket.id
      )
    );

    setSelectedMarket(null);
  };

  return (
    <div className="market-page">

      {/* Page Header */}
      <div className="market-page-header">

        <div>
          <h1>Market Rates</h1>

          <p>
            Manage daily banana market rates
          </p>
        </div>

        <button
          type="button"
          className="add-market-button"
          onClick={() => navigate("/market/add")}
        >
          + Add Market Rate
        </button>

      </div>

      {/* Market Table */}
      <div className="market-table-container">

        <table className="market-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Market</th>
              <th>Minimum</th>
              <th>Current</th>
              <th>Maximum</th>
              <th>Vehicles</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {marketRates.map((market) => (
              <tr key={market.id}>

                <td>
                  {market.date}
                </td>

                <td>
                  {market.market}
                </td>

                <td className="price">
                  ₹{market.minimum}
                </td>

                <td className="price">
                  ₹{market.current}
                </td>

                <td className="price">
                  ₹{market.maximum}
                </td>

                <td>
                  {market.vehicles}
                </td>

                <td>
                  <div className="action-buttons">

                    {/* Edit */}
                    <button
                      type="button"
                      className="edit-button"
                      onClick={() =>
                        navigate(
                          `/market/edit/${market.id}`
                        )
                      }
                    >
                      Edit
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDeleteClick(market)
                      }
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Delete Confirmation Modal */}
      {selectedMarket && (
        <div className="modal-overlay">

          <div className="delete-modal">

            <h2>Delete Market</h2>

            <p>
              Are you sure you want to delete this
              market record?
            </p>

            <div className="delete-market-info">
              <strong>
                {selectedMarket.market}
              </strong>

              <span>
                {selectedMarket.date}
              </span>
            </div>

            <div className="modal-actions">

              <button
                type="button"
                className="modal-cancel-button"
                onClick={handleCancelDelete}
              >
                Cancel
              </button>

              <button
                type="button"
                className="modal-delete-button"
                onClick={handleConfirmDelete}
              >
                Yes, Delete
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default MarketRates;