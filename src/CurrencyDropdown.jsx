import { useState, useEffect } from "react";
import "./CurrencyStyling.css";
import CurrencyConverter from "./CurrencyConverter";
import CurrencyContext from "./CurrencyContext";
import { useContext } from "react";

function CurrencyDropdown() {

    const [currencies, setCurrencies] = useState([]);
    const {currencyFrom, currencyTo, setCurrencyFrom, setCurrencyTo} = useContext(CurrencyContext);

    useEffect(() => {
        fetch ('https://v6.exchangerate-api.com/v6/3dfe3bb93a1a753e9577b8f6/codes')
        .then((res) => res.json())
        .then((data) => setCurrencies(data.supported_codes));
        // setCurrencies([
        // ["AED","UAE Dirham"],
        // ["AFN","Afghan Afghani"],
        // ["ALL","Albanian Lek"],
        // ["AMD","Armenian Dram"],
        // ["ANG","Netherlands Antillian Guilder"]
        // ]);
    }, []);

  return (
    <>
        <div className="currencyContainer">
        <p>I want to convert</p>
        <select 
            name="currency" 
            id="currencySelect" 
            onChange={(event)=>{setCurrencyFrom(event.target.value);
        }}
        value={currencyFrom}>
            {currencies.map((currency) => (
                <option value={currency[0]} key={currency[0]}>
                {currency[1]} 
            </option>
            ))}
        </select>
        <p>to</p>
        <select 
            name="currency" 
            id="currencySelect" 
            onChange={(event)=>{setCurrencyTo(event.target.value);
        }}
        value={currencyTo}>
            {currencies.map((currency) => (
                <option value={currency[0]} key={currency[0]}>
                {currency[1]} 
            </option>
            ))}
        </select>
     </div>
     <CurrencyConverter currencyFrom={currencyFrom} currencyTo={currencyTo}/>
    </>
    );
}
export default CurrencyDropdown;