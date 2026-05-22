import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map(product => (
        <div key={product.id}>
          <img src={product.image} width="150" />
          <h2>{product.title}</h2>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;