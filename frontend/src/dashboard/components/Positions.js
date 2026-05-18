import React, { useState, useEffect } from "react";
import axios from "axios";

// import { positions } from "../data/data";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);
  const generalContext = React.useContext(require("./GeneralContext").default);

  useEffect(() => {
    // Simulating data fetch
    axios.get('http://localhost:3006/addpositions', { withCredentials: true })
      .then(response => {
        setAllPositions(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the positions data!', error);
      });
  }, [generalContext.lastUpdated]);
  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {allPositions.map((stock, index) => {
            const currVal = stock.price * stock.qty;
            const isProfit = currVal - (stock.avg * stock.qty) >= 0.0;
            const profitClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td className={profitClass}>{(currVal - (stock.avg * stock.qty)).toFixed(2)}</td>
                <td className={dayClass}>{stock.net}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;