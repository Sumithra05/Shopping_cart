function App() {
  const handleClick = (id) => {
    alert("hey! you clicked: " + id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "serif" }}>
      <p>Refresh here to see your changes</p>

      <div
        id="div-element-1"
        onClick={() => handleClick("div-element-1")}
      >
        I am DIV
      </div>

      <span
        id="span-element-1"
        onClick={() => handleClick("span-element-1")}
        style={{ display: "block" }}
      >
        I am SPAN
      </span>

      <button
        id="button-element-1"
        onClick={() => handleClick("button-element-1")}
      >
        I am Button
      </button>

      <br />

      <a
        href="#"
        id="link-element-1"
        onClick={(e) => {
          e.preventDefault();
          handleClick("link-element-1");
        }}
      >
        I am LINK
      </a>

      <br />
      <br />

      {/* Styled elements */}
      <div
        id="div-element-2"
        onClick={() => handleClick("div-element-2")}
        style={{
          background: "#cfe9f0",
          padding: "20px",
          width: "150px",
          margin: "15px 0",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        I am DIV
      </div>

      <span
        id="span-element-2"
        onClick={() => handleClick("span-element-2")}
        style={{
          display: "inline-block",
          background: "#b7dfe8",
          padding: "20px",
          width: "150px",
          marginBottom: "15px",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        I am SPAN
      </span>

      <br />

      <button
        id="button-element-2"
        onClick={() => handleClick("button-element-2")}
        style={{
          background: "#b7dfe8",
          padding: "15px",
          width: "170px",
          margin: "20px 0",
          borderRadius: "6px",
          border: "1px solid #333",
          cursor: "pointer"
        }}
      >
        I am Button
      </button>

      <br />

      <a
        href="#"
        id="link-element-2"
        onClick={(e) => {
          e.preventDefault();
          handleClick("div-element-2");
        }}
        style={{
          display: "inline-block",
          background: "#b7dfe8",
          padding: "15px",
          width: "170px",
          borderRadius: "6px",
          textAlign: "center"
        }}
      >
        I am LINK
      </a>
    </div>
  );
}

export default App;
