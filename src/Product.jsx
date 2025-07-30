import style from "./css/product.module.css";
function Product() {
  return (
    <div>
      <div>
        <div className={style.card}>
          <img className={style.img}
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
            alt=""
          />
          <div className={style.textWrap}>
            <h4>HAVIT HV-H2178D 3.5mm Wired Headphone</h4>
            <p>Price $10</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product;
