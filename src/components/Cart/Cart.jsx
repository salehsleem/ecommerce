import { useContext } from "react"
import Loadingscreen from "../Loadingscreen/Loadingscreen";
import { cartStoreContext } from "../../CartContext/CartContextProvider";
import { Link } from "react-router-dom";

export default function Cart({ crrUser }) {

    const { cartProducts, totalCartPrice, deleteProductsFromCart, updateCountCart } = useContext(cartStoreContext);
    console.log(cartProducts);

    return <>
        {cartProducts ? <div className="container cartContainer py-5 h-auto">
            <h2 className="text-center pb-3">Hellow {crrUser.name}</h2>
            <div className="mb-3 d-flex justify-content-between">
                <h5>totalCartPrice : <span className="text-primary">{totalCartPrice}</span></h5>
                <Link to={"/payment"}>
                    <button className="btn btn-primary">Confirm</button>
                </Link>
            </div>
            <div className="row g-5">
                {cartProducts.map(function (product, index) {
                    return <div key={index} className="col-md-4 col-sm-6">
                        <div className="product">
                            <img className="w-100" src={product.product.imageCover} alt={product.product.title} />
                            {/* <h5>Title : {product.title.slice(0,10)}</h5> */}
                            <h5>Count : {product.count}</h5>
                            <h5>Price : {product.price} </h5>
                            <input min={1} onChange={function (e) { updateCountCart(product.product._id, e.target.value) }} value={product.count} className="form-control" type="number" placeholder="Count..." />
                            <button onClick={function () { deleteProductsFromCart(product.product._id) }} className="btn btn-danger mt-2">remove</button>
                        </div>
                    </div>
                })}
            </div>
        </div> : <Loadingscreen />}
    </>

}