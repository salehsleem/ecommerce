import axios from "axios";
import { createContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import  $ from "jquery"

export const cartStoreContext = createContext();

export default function CartContextProvider({ children }) {

   const navigate = useNavigate()

   const [numOfCartItems, setNumOfCartItems] = useState(0);
   const [totalCartPrice, setTotalCartPrice] = useState(0);
   const [cartProducts, setCartProducts] = useState(null);
   const [cartId, setCartId] = useState(null);

   async function addProductsToCart(proId) {
      try {
         const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/cart`, {
            "productId": proId
         }, {
            headers: { "token": localStorage.getItem("token") }
         })
         // console.log(data);
         
         if (data.status == "success") {
            return true;
         }
         else {
            return false;
         }
      } catch (error) {
         console.log('error');
      }
   }

   async function getCartProducts() { 
      try {
         const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/cart`, {
            headers: { "token": localStorage.getItem("token") }
         });
         console.log(data);
         
         if (data.status === "success") {
            setNumOfCartItems(data.numOfCartItems);
            setTotalCartPrice(data.data.totalCartPrice);
            setCartProducts(data.data.products);
            setCartId(data.data._id);
            return true;
         }
      } catch (error) {
         if (error.response.status == 404) {
            $(".errorCart").fadeIn(500, function () {
               setTimeout(function () {
                  $(".errorCart").fadeOut(500);
                  navigate("/home");
               }, 2000);
            })
            
         }
      }
   }

   async function deleteProductsFromCart(id) {
      try {
         const { data } = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
            headers: { "token": localStorage.getItem("token") }
         });
         console.log(data);
         
         if (data.status === "success") {
            setNumOfCartItems(data.numOfCartItems);
            setTotalCartPrice(data.data.totalCartPrice);
            setCartProducts(data.data.products);
            return true;
         }
      } catch (error) {
         console.log(error);
      }
   }

   async function updateCountCart(id, count) {
      try {
         const { data } = await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
            "count": count
         }, {
            headers: { "token": localStorage.getItem("token") }
         })
         if (data.status === "success") {
            setNumOfCartItems(data.numOfCartItems);
            setTotalCartPrice(data.data.totalCartPrice);
            setCartProducts(data.data.products);
         }
      } catch (error) {
         console.log(error);
      }
   }

   useEffect(function () {
      getCartProducts();
   }, [])


   return <cartStoreContext.Provider value={{ addProductsToCart, numOfCartItems, totalCartPrice, cartProducts, deleteProductsFromCart, updateCountCart, cartId }}>

      <div style={{ "display": "none" }} className="errorCart alert alert-danger text-center">
         no cart exist
      </div>

      {children}
   </cartStoreContext.Provider>
}