import "./css/style.css";
import Product from "./Product";

function App() {
  return (
    <div>
      <h2 className="header">External Style</h2>
      <h2 className="sub-header">User List</h2>
      <div className="container">
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
        <div className="card">
          <div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxFu04gDvRAa2gfz5nE0rnPKZ6r6Ow7KvuAg&s"
              alt=""
              className="avatar"
            />
          </div>
          <div className="info">
            <h4>Md Mizanur Rahman</h4>
            <p>Software Engineer</p>
          </div>
        </div>
      </div>
      <h1 className="second-header">Style With CSS Module In React Js</h1>
      <h2 className="sub-header">Product Component</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
        <Product />
      </div>
    </div>
  );
}

export default App;
