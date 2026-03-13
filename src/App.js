import { useEffect, useState } from "react";
import axios from "axios";
import Select from "react-select";
import { HiSwitchHorizontal } from "react-icons/hi";
import "./App.css";

const currencyToCountry = {
  USD:"us", INR:"in", EUR:"eu", GBP:"gb", JPY:"jp", AUD:"au",
  CAD:"ca", CNY:"cn", SGD:"sg", AED:"ae", NZD:"nz", CHF:"ch",
  SEK:"se", NOK:"no", DKK:"dk", RUB:"ru", ZAR:"za", BRL:"br",
  MXN:"mx", KRW:"kr", HKD:"hk", TRY:"tr", SAR:"sa", THB:"th",
  MYR:"my", IDR:"id", PHP:"ph", PKR:"pk", BDT:"bd", LKR:"lk",
  VND:"vn"
};

function App(){

  const [info,setInfo] = useState({});
  const [input,setInput] = useState("");
  const [from,setFrom] = useState("usd");
  const [to,setTo] = useState("inr");
  const [options,setOptions] = useState([]);
  const [output,setOutput] = useState(0);

  useEffect(()=>{
    axios.get("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json")
    .then(res=>{

      const currencyOptions = Object.entries(res.data).map(([code,name])=>{
        const country = currencyToCountry[code.toUpperCase()] || "un";

        return{
          value:code,
          label:name,
          flag:`https://flagcdn.com/w20/${country}.png`
        }
      });

      setOptions(currencyOptions);
    })
  },[])

  useEffect(()=>{
    axios.get(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json`)
    .then(res=>{
      setInfo(res.data[from])
    })
  },[from])
  

  function convert(){
    const rate = info[to]
    if(rate){
      setOutput(input * rate)
    }
  }

  function flip(){
    const temp = from
    setFrom(to)
    setTo(temp)
  }

  const formatOptionLabel = ({label,value,flag})=>(
    <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
      <img src={flag} alt={value} width="20"/>
      {label} ({value.toUpperCase()})
    </div>
  )

  return(

    <div className="App">

      <div className="card">

        <h1 className="heading">Currency Converter</h1>

        <div className="container">

          <div className="left">
            <h3>Amount</h3>
            <input
            type="number"
            placeholder="Enter the amount"
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            />
          </div>

          <div className="middle">
            <h3>From</h3>

            <Select
            options={options}
            value={options.find(o=>o.value===from)}
            onChange={(e)=>setFrom(e.value)}
            formatOptionLabel={formatOptionLabel}
            isSearchable
            />

          </div>

          <div className="switch">
            <HiSwitchHorizontal size="30px" onClick={flip}/>
          </div>

          <div className="right">

            <h3>To</h3>

            <Select
            options={options}
            value={options.find(o=>o.value===to)}
            onChange={(e)=>setTo(e.value)}
            formatOptionLabel={formatOptionLabel}
            isSearchable
            />

          </div>

        </div>

        <button onClick={convert}>Convert</button>

        <div className="result">

          <h2>Converted Amount</h2>

          <p>
            {input} {from.toUpperCase()} = {output.toFixed(2)} {to.toUpperCase()}
          </p>

        </div>

      </div>

    </div>

  )
}

export default App