import axios from "axios"
import { useContext, useEffect, useState } from "react";
import Loadingscreen from "../Loadingscreen/Loadingscreen";
import { Link } from "react-router-dom";
import SliderHome from "../SliderHome/SliderHome";
import { cartStoreContext } from "../../CartContext/CartContextProvider";
import $ from "jquery"

export default function Home() {

  const { addProductsToCart } = useContext(cartStoreContext)

  async function addMyPrducts(id, index) {
    if (await addProductsToCart(id) == true) {
      $("#addMsg").fadeIn(1000, function () {
        setTimeout(function () {
          $("#addMsg").fadeOut(1000)
        }, 3000)
        $(`#addBtn${index}`).fadeOut(1000);
        $(`#delBtn${index}`).fadeIn(1000);
      })
    }
  }

  const [allProducts, setAllProducts] = useState(null)

  async function getAllProducts() {
    try {
      const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/products", {
        params: { "sort": "price" }
      });
      setAllProducts(data.data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(function () {
    getAllProducts()
  }, [])

  return <>

    {allProducts ? <div className="container py-5 position-relative">
      <div id="addMsg" style={{ "zIndex": 9999, "left": 0, "display": "none" }} className="alert bg-dark text-center text-white position-fixed top-50 ">product Added Successfully...</div>
      <SliderHome />
      <div className="row g-5 ">
        {allProducts.map(function (product, index) {
          return <div key={index} className="col-md-3 col-sm-6">

            <div className="product w-100 bg-primary p-2 rounded  rounded-2 text-white position-relative">
              <Link to={`/productdetails/${product.id}`}>
                <img className="w-100" src={product.imageCover} alt={product.title} />
                <h5 className="text-center text-white">{product.title.slice(0, 15)}</h5>
                <h6 className="text-warning">{product.category.name}</h6>
                <h6 className="position-absolute top-0 end-0 me-2 text-white bg-danger p-1">{product.ratingsAverage}</h6>
                <h6 className="text-white">price : {product.priceAfterDiscount ? <>
                  <span className="text-decoration-line-through me-2 text-white">{product.price}</span>
                  <span className="text-white">{product.priceAfterDiscount}</span>
                </> : <span className="text-white">{product.price}</span>}</h6>
              </Link>
              <button id={`addBtn${index}`} onClick={function () { addMyPrducts(product.id, index) }} className="btn btn-success">+</button>
              <button id={`delBtn${index}`} style={{ "display": "none" }} className="btn btn-danger">-</button>
            </div>


          </div>
        })}
      </div>

    </div> : <Loadingscreen />}
  </>

}