import axios from "axios"
import { useEffect, useState } from "react";
import Loadingscreen from "../Loadingscreen/Loadingscreen";

export default function AllOrders({crrUser}) {
    const [ allOrders , setAllOrders]=useState(null)
    async function getAllOrders() {
       try {
         const {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${crrUser.id}`)
         setAllOrders(data)
         console.log(data);
         
       } catch (error) {
            console.log(error); 
       }
    }

    useEffect(function(){
        getAllOrders()
    },[])
   
    return<>
    <h2 className="p-5">welcome {crrUser.name}</h2>
       {allOrders? <div className="container">
        <div className="row">
            {allOrders.map(function(order , index){return <div key={index} className="col-md-3 col-sm-6">
                <div className="order bg-primary text-white rounded-3">
                    <div className="container ">
                        <div className="row g-5">
                            {order.cartItems.map(function(item , index){return <div key={index} className="col-6">
                                <div className=" ">
                                    <img src={item.product.imageCover} className="w-100" alt={item.product.productTitle} />
                                    <h5>{item.product.productTitle}</h5>
                                    <h5>Count : {item.product.count}</h5>
                                    <h5>Price : {item.product.price}</h5>
                                </div>
                            </div>})}
                        </div>
                    </div>

                    <h5>Type Cash : {order.paymentMethodType}</h5>
                    <h5>Price : {order.totalOrderPrice}</h5>
                    <p>this order was delivered to ({order.shippingAddress.details} in {order.shippingAddress.city} with this number  : {order.shippingAddress.phone}) </p>
                </div>
            </div>})}
        </div>
       </div> : <Loadingscreen/>}
    </>

}