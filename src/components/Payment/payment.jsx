import axios from "axios"
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { cartStoreContext } from "../../CartContext/CartContextProvider";

export default function Payment() {

    const { cartId } = useContext(cartStoreContext)
    const navigate = useNavigate()
    async function confirmCashOrder(cartId) {
        try {
            const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
                "shippingAddress": {
                    "details": document.getElementById("details").value,
                    "phone": document.getElementById("phone").value,
                    "city": document.getElementById("city").value
                }
            }, {
                headers: { "token": localStorage.getItem("token") }
            })
            console.log(data);
            console.log(cartId);

            if (data.status === "success") {
                navigate("/allOrders")
            }
        } catch (error) {
            console.log(error);
        }
    }
    async function confirmCreditOrder(cartId) {
        try {
            const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`, {
                "shippingAddress": {
                    "details": document.getElementById("details").value,
                    "phone": document.getElementById("phone").value,
                    "city": document.getElementById("city").value
                }
            }, {
                headers: { "token": localStorage.getItem("token") },
                params: { "url": 'http://localhost:3000' }
            })
            console.log(data);

            if (data.status === "success") {
                window.open(data.session.url)
            }
        } catch (error) {
            console.log(error);
        }
    }

    return <>
        <div className="container text-center">
            <h2>hellow user</h2>
            <div className="w-50 m-auto">
                <form >
                    <label className="mt-3" htmlFor="details">address details</label>
                    <input className="form-control" type="text" id="details" placeholder="Address details... " />
                    <label className="mt-3" htmlFor="phone">phone</label>
                    <input className="form-control" type="phone" id="phone" placeholder="phone number.." />
                    <label className="mt-3" htmlFor="city">city</label>
                    <input className="form-control" type="text" placeholder="city" id="city" />

                    <button onClick={function () { confirmCashOrder(cartId) }} type="button" className="btn btn-primary m-3">confirm Cash</button>
                    <button onClick={function () { confirmCreditOrder(cartId) }} type="button" className="btn btn-primary m-3">confirm Credit</button>
                </form>
            </div>
        </div>
    </>
}