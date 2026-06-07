import "./footer.css"
export default function Footer() {



    return <>
        <div className="container-fluid footer p-5">
            <h2>welcome to Contact us</h2>
            <p>we will send you alink to download the app by your phone</p>
            <div className="email d-flex mt-5 pb-3 border-1 border-bottom border-dark">
                <input className="form-control w-75 me-5" type="email" placeholder="Email..." />
                <button className="w-25 btn btn-success">Share App Link</button>
            </div>
            <div className="payment row d-flex justify-content-between align-items-center pb-3 border-1 border-bottom border-dark my-5">
                <ul className="list-unstyled d-flex col-md-6 col-sm-12">
                    <li className="me-3 ">
                        <h6>Payment Parteners</h6>
                    </li>
                    <li className="me-3">
                        <i class="fa-brands fa-paypal"></i>
                    </li>
                    <li className="me-3">
                        <i class="fa-brands fa-paypal"></i>
                    </li>
                    <li className="me-3">
                        <i class="fa-brands fa-cc-mastercard"></i>
                    </li>
                </ul>
                <div className="downloads d-flex col-md-6 col-sm-12 align-items-center justify-content-lg-end">
                    <h6 className="text-black me-3">get deliveries with e-commerce</h6>
                    <button className="border-0 btn btn-dark d-flex me-3">
                        <i class="fa-brands fa-app-store fa-2x pe-2"></i>
                        Available on the App Store
                    </button>
                    <button className="border-0 btn btn-dark  d-flex">
                        <i class="fa-brands fa-google-play fa-2x pe-2"></i>
                        Get it on google play
                    </button>
                </div>
            </div>
        </div>
    </>

}