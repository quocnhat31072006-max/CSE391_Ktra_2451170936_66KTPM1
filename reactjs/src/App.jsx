import { useState } from "react";
import Header from "./component/Header";
import ProductForm from "./component/ProductForm";
import ProductRow from "./component/ProductRow";
import ProductTable from "./component/ProductTable.jsx";
import { initialProducts } from "./data/data.js";

import "./styles/app.css";

function App() {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  return (
    <div className="container my-4">
      <Header />
      <main className="row g-4">
        <section className="col-lg-4">
          <ProductForm onAddProduct={addProduct} />
        </section>
        <section className="col-lg-8">
          <ProductTable products={products} />
        </section>
      </main>
    </div>
  );
}

export default App;
