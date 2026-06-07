import React  from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function SliderHome() {

    const settings ={
        dots :true , 
        infinite : true,
        speed :500,
        slidesToShow:1,
        slidesToScroll:1
    }

    return <>
        <div className="container h-50 py-5">
            <Slider {...settings} >
                <div><img style={{"height" : "350px"}} src={require("../../images/pexels-photo-103305.jpeg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/pexels-photo-92633.jpeg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/images (1).jpg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/download (5).jpg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/images (2).jpg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/images (3).jpg")} className="w-75 m-auto" alt="sss" /></div>
                <div><img style={{"height" : "350px"}} src={require("../../images/23-320x391.jpg")} className="w-75 m-auto" alt="sss" /></div>
                
            </Slider>
        </div>
       
    </>

}