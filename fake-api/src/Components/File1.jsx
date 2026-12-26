import React, { useState, useEffect } from "react";
//  import axios from "axios";
 const File1 = ({ search }) => {

  const [products, setProducts] = useState([]);

useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);
  // const getProducts = async () => {
  //   try {
  //     const response = await axios.get(
  //         "http://localhost:4000/products/getProduct"
  //     );

  //     setProducts(response.data);

  //   } catch (error) {
  //     console.log("error:",error);
  //   }
  // };

  // useEffect(() => {
  //   getProducts();
  // }, []);

  let filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      {filteredProducts.map((elem, index) => {
        return (
          <div className="card" key={index}>
            <img src={elem.image} alt={elem.title} />
            <div className="card-content">
              <h2>{elem.title}</h2>
              <p className="price">${elem.price}</p>
              <p>{elem.category}</p>
              <button>Add to Cart</button>
             
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default File1;
