import React, { useState, useEffect } from "react";
import axios from "axios";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openBuyWindow: (uid) => { },
  closeBuyWindow: () => { },
  handleOrderSuccess: () => { },
  lastUpdated: 0,
  availableFunds: 0,
  fetchFunds: () => { },
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [buyWindowMode, setBuyWindowMode] = useState("BUY");
  const [lastUpdated, setLastUpdated] = useState(Date.now());
  const [availableFunds, setAvailableFunds] = useState(0);

  const fetchFunds = async () => {
    try {
      const res = await axios.get("http://localhost:3006/userFunds", { withCredentials: true });
      setAvailableFunds(res.data.funds);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFunds();
  }, []);

  const handleOpenBuyWindow = (uid, mode) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setBuyWindowMode(mode);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setBuyWindowMode("BUY");
  };

  const handleOrderSuccess = () => {
    setLastUpdated(Date.now());
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        buyWindowMode: buyWindowMode,
        handleOrderSuccess: handleOrderSuccess,
        lastUpdated: lastUpdated,
        availableFunds: availableFunds,
        fetchFunds: fetchFunds,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} mode={buyWindowMode} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;