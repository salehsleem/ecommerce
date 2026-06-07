import axios from "axios"
import { useEffect, useState } from "react";
import Loadingscreen from "../Loadingscreen/Loadingscreen";
import { Link, useParams } from "react-router-dom";

export default function BrandProducts() {

    const { id } = useParams()
    console.log(id);
    

    const [brandProducts, setBrandProducts] = useState(null)

    async function getBrandProducts() {
        try {
            const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products`, {
                params: { "brand": id}
            });
            setBrandProducts(data.data)
            console.log(data.data);
            
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(function () {
        getBrandProducts()
    }, [])
    
    return <>
          {/* {brandProducts.length == 0 ? <h2 className="text-center py-5 my-5">not data available</h2> : brandProducts ? <div className="container">
            <div className="row">
                {brandProducts.map(function (brand, index) {
                    return <div key={index} className="col-3">
                        <Link to={`/productdetails/${brand.id}`}>
                            <div className="brandProducts">
                                <img src={brand.imageCover} alt={brand.title} />
                                <h2>{brand.title}</h2>
                                <p>{brand.description}</p>
                                <h6>Price : {brand.price}</h6>
                            </div>
                        </Link>
                    </div>
                })}
            </div>
        </div> : <Loadingscreen />} */}

        {brandProducts? <div className="container">
            <div className="row">
                 {brandProducts.length == 0 ? <h2 className="text-center py-5 my-5">not data available</h2> :brandProducts.map(function (brand, index) {
                    return <div key={index} className="col-md-4 col-sm-6">
                        <Link to={`/productdetails/${brand.id}`}>
                            <div className="brandProducts bg-info text-center text-black">
                                <img className="w-100" src={brand.imageCover} alt={brand.title} />
                                <h2>{brand.title}</h2>
                                {/* <p>{brand.description}</p> */}
                                <h6>Price : {brand.price}</h6>
                            </div>
                        </Link>
                    </div>
                })}
                
            </div>
        </div> : <Loadingscreen/>}
    </>

}