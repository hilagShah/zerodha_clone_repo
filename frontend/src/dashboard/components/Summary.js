import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const Summary = () => {
  const { availableFunds, lastUpdated } = useContext(GeneralContext);
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3006/addholdings', { withCredentials: true })
      .then(response => {
        setAllHoldings(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the holdings data!', error);
      });
  }, [lastUpdated]);

  const totalInvestment = allHoldings.reduce((acc, stock) => acc + (stock.avg * stock.qty), 0);
  const currentValue = allHoldings.reduce((acc, stock) => acc + (stock.price * stock.qty), 0);
  const pnl = currentValue - totalInvestment;

  return (
    <>
      <div className="username">
        <h6>Hi, User!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{availableFunds}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Opening balance <span>{availableFunds}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className="profit">
              {pnl.toFixed(2)} <small>+0.00%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{currentValue.toFixed(2)}</span>{" "}
            </p>
            <p>
              Investment <span>{totalInvestment.toFixed(2)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;