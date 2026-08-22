import { useState } from "react";
import "./MarketHistory.css";

function MarketHistory() {
  const [selectedMarket, setSelectedMarket] = useState("All Markets");
  const [selectedDate, setSelectedDate] = useState("");

  const [search, setSearch] = useState("");

  const marketHistory = [
    {
      id: 1,
      date: "12 Aug 2026",
      market: "Burhanpur",
      minimum: 1000,
      current: 1700,
      maximum: 2400,
      vehiclesIn: 193,
      vehiclesSold: 187,
    },
    {
      id: 2,
      date: "11 Aug 2026",
      market: "Burhanpur",
      minimum: 981,
      current: 1651,
      maximum: 2301,
      vehiclesIn: 185,
      vehiclesSold: 179,
    },
    {
      id: 3,
      date: "10 Aug 2026",
      market: "Burhanpur",
      minimum: 950,
      current: 1600,
      maximum: 2200,
      vehiclesIn: 178,
      vehiclesSold: 170,
    },
    {
      id: 4,
      date: "09 Aug 2026",
      market: "Burhanpur",
      minimum: 920,
      current: 1550,
      maximum: 2150,
      vehiclesIn: 171,
      vehiclesSold: 165,
    },
    {
      id: 5,
      date: "08 Aug 2026",
      market: "Burhanpur",
      minimum: 900,
      current: 1500,
      maximum: 2100,
      vehiclesIn: 164,
      vehiclesSold: 158,
    },
  ];

  const filteredHistory = marketHistory.filter((market) => {
    const matchesMarket =
      selectedMarket === "All Markets" ||
      market.market === selectedMarket;

    const matchesSearch =
      market.market
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesMarket && matchesSearch;
  });

  return (
    <div className="history-page">

      {/* Header */}

      <div className="history-header">

        <div>
          <h1>Market History</h1>

          <p>
            View previous banana market rates
          </p>
        </div>

      </div>


      {/* Filters */}

      <section className="history-filters">

        <div className="history-filter-group">

          <label htmlFor="historyDate">
            Select Date
          </label>

          <input
            id="historyDate"
            type="date"
            value={selectedDate}
            onChange={(event) =>
              setSelectedDate(event.target.value)
            }
          />

        </div>


        <div className="history-filter-group">

          <label htmlFor="historyMarket">
            Select Market
          </label>

          <select
            id="historyMarket"
            value={selectedMarket}
            onChange={(event) =>
              setSelectedMarket(event.target.value)
            }
          >
            <option>
              All Markets
            </option>

            <option>
              Burhanpur
            </option>
          </select>

        </div>


        <div className="history-filter-group">

          <label htmlFor="historySearch">
            Search
          </label>

          <input
            id="historySearch"
            type="text"
            placeholder="Search market..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

      </section>


      {/* History Table */}

      <section className="history-table-container">

        <table className="history-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Market</th>
              <th>Minimum</th>
              <th>Current</th>
              <th>Maximum</th>
              <th>Vehicles In</th>
              <th>Vehicles Sold</th>
            </tr>
          </thead>

          <tbody>

            {filteredHistory.length > 0 ? (

              filteredHistory.map((market) => (

                <tr key={market.id}>

                  <td>
                    {market.date}
                  </td>

                  <td className="history-market-name">
                    {market.market}
                  </td>

                  <td className="history-price">
                    ₹{market.minimum}
                  </td>

                  <td className="history-current-price">
                    ₹{market.current}
                  </td>

                  <td className="history-price">
                    ₹{market.maximum}
                  </td>

                  <td>
                    {market.vehiclesIn}
                  </td>

                  <td>
                    {market.vehiclesSold}
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan="7"
                  className="history-empty"
                >
                  No market history found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </section>


      {/* Summary */}

      <div className="history-summary">

        <div className="history-summary-card">

          <span>
            Records
          </span>

          <strong>
            {filteredHistory.length}
          </strong>

        </div>


        <div className="history-summary-card">

          <span>
            Highest Current Rate
          </span>

          <strong>
            ₹
            {filteredHistory.length
              ? Math.max(
                  ...filteredHistory.map(
                    (item) => item.current
                  )
                )
              : 0}
          </strong>

        </div>


        <div className="history-summary-card">

          <span>
            Lowest Current Rate
          </span>

          <strong>
            ₹
            {filteredHistory.length
              ? Math.min(
                  ...filteredHistory.map(
                    (item) => item.current
                  )
                )
              : 0}
          </strong>

        </div>

      </div>

    </div>
  );
}

export default MarketHistory;