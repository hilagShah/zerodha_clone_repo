import React, { useState, useEffect } from "react";
import axios from "axios";
// import { holdings } from "../data/data";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const generalContext = React.useContext(require("./GeneralContext").default);

  useEffect(() => {
    axios.get('http://localhost:3006/addholdings', { withCredentials: true })
      .then(response => {
        setAllHoldings(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the holdings data!', error);
      });
  }, [generalContext.lastUpdated]);
  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {allHoldings.map((stock, index) => {
            const curVal = stock.price * stock.qty;
            const isProfit = curVal - (stock.avg * stock.qty) >= 0.0;
            const profitClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curVal.toFixed(2)}</td>
                <td className={profitClass}>{(curVal - (stock.avg * stock.qty)).toFixed(2)}</td>
                <td className={profitClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            )
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {allHoldings.reduce((acc, stock) => acc + (stock.avg * stock.qty), 0).toFixed(2)}{" "}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {allHoldings.reduce((acc, stock) => acc + (stock.price * stock.qty), 0).toFixed(2)}{" "}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>
            {(allHoldings.reduce((acc, stock) => acc + (stock.price * stock.qty), 0) - allHoldings.reduce((acc, stock) => acc + (stock.avg * stock.qty), 0)).toFixed(2)} (+0.00%)
          </h5>
          <p>P&L</p>
        </div>
      </div>
    </>
  );
};

export default Holdings;