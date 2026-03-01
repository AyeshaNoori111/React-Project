import "./Electronics.css";
function Electronics() {
  return (
    <div className="electronics">
      <h2>Electronics</h2>
<div className="products">
        <div className="card">
          <img
            src="https://m.media-amazon.com/images/I/61l9ppRIiqL._SX679_.jpg"width={300}alt="Laptop"
          />
          <h4>Laptop</h4>
          <p>₹55,999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://m.media-amazon.com/images/I/71TPda7cwUL._SX679_.jpg"width={300}
            alt="Headphones"
          />
          <h4>Headphones</h4>
          <p>₹2,999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://m.media-amazon.com/images/I/61ZjlBOp+rL._SX679_.jpg"width={300}
            alt="Smart TV"
          />
          <h4>Smart TV</h4>
          <p>₹32,999</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img
            src="https://m.media-amazon.com/images/I/61vGQNUEsGL._SX679_.jpg" width={300}
            alt="Bluetooth Speaker"
          />
          <h4>Bluetooth Speaker</h4>
          <p>₹1,999</p>
          <button>Add to Cart</button>
        </div>
        <div className="card">
          <img
          src="https://m.media-amazon.com/images/I/81k+9bxwwaL._AC_UY327_FMwebp_QL65_.jpg"
            width={300}
            alt="Bluetooth Speaker"
          />
          <h4>truke Mega 9</h4>
          <p>₹999</p>
          <button>Add to Cart</button>
        </div>
        <div className="card">
          <img
          src="https://m.media-amazon.com/images/I/61vf6L4l56L._AC_UL480_FMwebp_QL65_.jpg"
            width={300}
            alt="Bluetooth Speaker"
          />
          <h4>Electric Screwdriver Drill Kit </h4>
          <p>₹1,099</p>
          <button>Add to Cart</button>
        </div>
      </div>
      </div>
  
  );
}

export default Electronics;
