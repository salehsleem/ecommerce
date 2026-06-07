import axios from "axios"
import { useEffect, useState } from "react";
import Loadingscreen from "../Loadingscreen/Loadingscreen";
import { Link } from "react-router-dom";

export default function Brands() {

    const [allBrands, setAllBrands] = useState(null)

    async function getAllBrands() {
        try {
            const { data } = await axios.get("https://ecommerce.routemisr.com/api/v1/brands");
            setAllBrands(data.data)
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(function () {
        getAllBrands();
    }, [])

    return <>
        {allBrands ? <div className="container py-5">
            <div className="row align-items-center align-content-center justify-content-center">
                <div className="col-md-3 col-sm-6">
                    <div className="staticOurBrands text-center ">
                        <h3 className="text-primary">Our Brands</h3>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatem,</p>
                    </div>
                </div>
                {allBrands.map(function (brand, index) {
                    return <div key={index} className="col-md-3 col-sm-6">
                        <Link to={`/brandproducts/${brand._id}`}>
                            <div className="brand text-center">
                                <img src={brand.image} className="w-75" alt={brand.name} />
                                <h5 className="text-primary">{brand.name}</h5>
                            </div>
                        </Link>
                    </div>
                })}
            </div>
        </div> : <Loadingscreen />}
    </>

}