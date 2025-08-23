import {useState, useEffect, useContext} from "react";
import CurrencyContext from "./CurrencyContext";

function CurrencyConverter(props) {
    const [amount, setAmount] = useState("");
// amount captures the value entered by the user, and is "" by default

    const [output, setOutput] = useState(0);
// output captures the value of the converted currency
    const {currencyFrom, currencyTo} = useContext(CurrencyContext);

useEffect(
    () => {
	fetch(
        "https://v6.exchangerate-api.com/v6/3dfe3bb93a1a753e9577b8f6/pair/" + 
        props.currencyFrom + 
        "/" + 
        props.currencyTo +
         "/" +
        amount
        )
		// 1. Call the API with the correct method and headers
		.then(res => res.json())
		// 2. Get the JSON response
		.then(data => setOutput(data.conversion_result))
		// 3. Call setOutput to store the value
// 		.catch(< FILL THIS IN >)
// 		// 4. Catch any errors
}, [
    amount,
    props.currencyFrom,
    props.currencyTo
]);

    return (
        <div className="currencyContainer">
            <input 
                value={amount}
                placeholder="Enter amount"
                className="converterInput"
                onChange={(event) => {
                    setAmount(event.target.value);
                }}
            />
            <p>{props.currencyFrom}</p>
            <p>=</p>
            <p className="convertedAmount">{output}</p>
            <p>{props.currencyTo}</p>
        </div>
    );
}

export default CurrencyConverter;