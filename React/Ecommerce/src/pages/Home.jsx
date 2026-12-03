import React, { useEffect, useState } from "react";
import ProductCard from "../Common/ProductCard";
import axios from "axios";

export default function Home() {
  const [men, setmen] = useState([]);

  let Fetch = () => {
    axios
      .get(
        "https://www.wscubetech.co/ecommerce-api/products.php?categories=mens-shirts",
      )
      .then((res) => {
        setmen(res.data.data);
      });
  };

  useEffect(() => {
    Fetch();
  }, []);

  return (
    <>
      <div className="max-w-[1320px] border border-1 border-red-500 mx-auto my-5">
        <h1 className="text-center text-4xl font-bold text-blue-400 py-3">
          Men's Category
        </h1>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 py-5">
          {men.length > 0
            ?

            men.map((v, i) => {
              return (
                <ProductCard
                  id={v.id}
                  name={v.name}
                  price={v.price}
                  image={v.image}
                  rating={v.rating}
                  slug={v.slug}
                  description={v.description}
                />
              )
            }
            )
            :
            (
              <p>No Product Available</p>
            )
          }

        </div>
      </div>
    </>
  );
}
