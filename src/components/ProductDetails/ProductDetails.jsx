import axios from "axios";
import { useContext, useEffect, useState } from "react";
import Loadingscreen from "../Loadingscreen/Loadingscreen";
import { useParams } from "react-router-dom";
import { cartStoreContext } from "../../CartContext/CartContextProvider";
import $ from 'jquery'


export default function ProductDetails() {

    const { addProductsToCart,deleteProductsFromCart } = useContext(cartStoreContext)

    async function addMyProducts(id) {
        if (await addProductsToCart(id) == true) {
            $(".sucMes").fadeIn(1000, function () {
                setTimeout(function () {
                    $(".sucMes").fadeOut(1000)
                }, 2000)
            })
            $("#delBtn").fadeIn(1000);
            $("#addBtn").fadeOut(1000);
        }
    }

    async function deleteMyProducts(id) {
        if (await deleteProductsFromCart(id) == true) {
            $(".delMes").fadeIn(1000 , function(){
                setTimeout(function(){
                    $(".delMes").fadeOut(1000 )
                },2000);
                $("#addBtn").fadeIn(1000);
                $("#delBtn").fadeOut(1000);
            })
        }
    }

    const { id } = useParams()

    const [productDetails, setProductDetails] = useState(null)

    async function getProductDetails() {
        try {
            const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
            setProductDetails(data.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(function () {
        getProductDetails()
    }, [])

    return <>
        {productDetails ? <div className="container py-5">
            <div className="row">
                <div className="col-3">
                    <div className="productImg">
                        <img className="w-100" src={productDetails.imageCover} alt="productDetails.title" />
                    </div>
                </div>
                <div className="col-9">
                    <div className="productdetails">
                        <h2>{productDetails.title}</h2>
                        <p>{productDetails.description}</p>
                        <p>Price : {productDetails.price}</p>
                        <p>Quentity : {productDetails.quentity}</p>
                        <button id="addBtn" onClick={function () { addMyProducts(productDetails.id) }} className="btn btn-success text-white w-100">Add Product to cart + </button>
                        <button id="delBtn" onClick={function(){deleteMyProducts(productDetails.id)}} style={{ "display": "none" }} className="btn btn-danger text-white w-100">Remove Product from cart - </button>
                        <div style={{ "display": "none" }} className="sucMes alert alert-success text-center mt-2">
                            product added successfully...
                        </div>
                        <div style={{ "display": "none" }} className="delMes alert alert-success text-center mt-2">
                            product removed successfully...
                        </div>
                    </div>
                </div>
            </div>
        </div> : <Loadingscreen />}
    </>

}