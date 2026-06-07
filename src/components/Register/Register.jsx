import axios from "axios";
import { useFormik } from "formik"
import $ from 'jquery'
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate()

    const user = {
        name: "",
        email: "",
        phone: "",
        password: "",
        rePassword: ""
    }

    async function registerNewUser(obj) {
        try {
            const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", obj);
            console.log(data);
            
            if (data.message === "success") {
                $(".sucMsg").fadeIn(1000, function () {
                    setTimeout(() => {
                        $(".sucMsg").fadeOut(1000)
                    }, 3000);
                })
                navigate("/login")
            }
        } catch (error) {
            $(".errMsg").fadeIn(1000, function () {
                setTimeout(function () {
                    $(".errMsg").fadeOut(1000)
                }, 3000)
            })
        }
    }

    const formik = useFormik({
        initialValues: user,

        onSubmit: function (values) {
            registerNewUser(values)
        },

        validate: function (values) {
            const errors = {};
            if (values.name.length < 3) {
                errors.name = "name must be more than 2 character"
            }
            if (values.email.includes(".com") === false && values.email.includes("@")) {
                errors.email = "email must be contain .com and @"
            }
            if (! values.phone.match(/^(02)?01[0125][0-9]{8}$/)) {
                errors.phone = "phone must be egyptian number"
            }
            if (values.password.length < 6 || values.password.length > 12) {
                errors.password = "password must be more than 6 character and less than 12 character "
            }
            if (values.rePassword !== values.password) {
                errors.rePassword = "rePassword must be exact password"
            }
            return errors;
        }
    })

    return <>
        <div className="container py-5">

            <h2>Registeration Form</h2>

            <div style={{ "display": "none" }} className="errMsg alert alert-danger text-center">
                email already in use
            </div>

            <div style={{ "display": "none" }} className="sucMsg alert alert-success text-center">
                congratulation
            </div>

            <form onSubmit={formik.handleSubmit}>
                <div className="name py-3">
                    <label htmlFor="name">name</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.name} type="text" className="form-control mb-2" id="name" placeholder="name" />
                    {formik.errors.name && formik.touched.name ? <div className="alert alert-danger text-center">{formik.errors.name}</div> : ""}
                </div>
                <div className="email py-3">
                    <label htmlFor="email">email</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} type="email" className="form-control" id="email" placeholder="email" />
                    {formik.errors.email && formik.touched.email ? <div className="alert alert-danger text-center">{formik.errors.email}</div> : ""}
                </div>
                <div className="phone py-3">
                    <label htmlFor="phone">phone</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.phone} type="text" className="form-control" id="phone" placeholder="phone" />
                    {formik.errors.phone && formik.touched.phone ? <div className="alert alert-danger text-center">{formik.errors.phone}</div> : ""}
                </div>
                <div className="password py-3">
                    <label htmlFor="password">password</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} type="password" className="form-control" id="password" placeholder="password" />
                    {formik.errors.password && formik.touched.password ? <div className="alert alert-danger text-center">{formik.errors.password}</div> : ""}
                </div>
                <div className="rePassword py-3">
                    <label htmlFor="rePassword">rePassword</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.rePassword} type="password" className="form-control" id="rePassword" placeholder="rePassword" />
                    {formik.errors.rePassword && formik.touched.rePassword ? <div className="alert alert-danger text-center">{formik.errors.rePassword}</div> : ""}
                </div>

                <button type="submit" className="btn btn-outline-primary">Register</button>
            </form>
        </div>
    </>

}