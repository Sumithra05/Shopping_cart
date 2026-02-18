// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

export default function App() {
  
  const [stock, setStock] = useState({
    Jacket: 5,
    Pants: 4,
    Scarf: 2,
    Pajamas: 5,
    Shirt: 6,
  });

  
  const [cart, setCart] = useState({
    Jacket: 0,
    Pants: 0,
    Scarf: 0,
    Pajamas: 0,
    Shirt: 0,
  });

  const pricePerItem = 10;

  
  const addToCart = (item) => {
    if (stock[item] > 0) {
      setStock({ ...stock, [item]: stock[item] - 1 });
      setCart({ ...cart, [item]: cart[item] + 1 });
    }
  };

  
  const billAmount =
    Object.values(cart).reduce((sum, qty) => sum + qty, 0) *
    pricePerItem;

  return (
    <div style={styles.container}>
      <h2>Clothing List</h2>
      <div>
        {Object.keys(stock).map((item) => (
          <button
            key={item}
            style={styles.button}
            onClick={() => addToCart(item)}
          >
            {item}:{stock[item]}
          </button>
        ))}
      </div>

      <h2>Shopping Cart</h2>
      <div>
        {Object.keys(cart).map((item) => (
          <button key={item} style={styles.button}>
            {item}:{cart[item]}
          </button>
        ))}
      </div>

      <h2>Bill Amount is $ {billAmount}</h2>
    </div>
  );
}


const styles = {
  container: {
    background: "lightblue",
    padding: "20px",
    width: "500px",
    margin: "auto",
    fontFamily: "Arial",
  },
  button: {
    margin: "5px",
    padding: "5px 10px",
    border: "1px solid black",
    background: "white",
    cursor: "pointer",
  },
};
