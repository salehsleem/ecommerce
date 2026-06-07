import axios from "axios";
import { useFormik } from "formik"
import $ from "jquery"
import { useNavigate } from "react-router-dom";

export default function Login({ getUserData }) {

    const navigate = useNavigate()

    const user = {
        email: "",
        password: ""
    }

    async function loginUser(obj) {
        try {
            const { data } = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin", obj);
            if (data.message == "success") {
                localStorage.setItem("token", data.token)
                getUserData();
                $(".sucMsg").fadeIn(500, function () {
                    setTimeout(() => {
                        $(".sucMsg").fadeOut(500)
                    }, 2000)
                });
                navigate("/home");
            }
        } catch (error) {
            $(".errMsg").fadeIn(1500, function () {
                $(".errMsg").fadeOut(1500, function () {
                    navigate("/register");
                })
            });
        }
    }

    const formik = useFormik({
        initialValues: user,
        onSubmit: function (values) {
            loginUser(values)
        },
        validate: function (values) {
            const errors = {};
            if (values.email.includes(".com") == false || values.email.includes("@") == false) {
                errors.email = "email not exit"
            }
            if (values.password.length < 6 || values.password.length > 12) {
                errors.password = "password incorrect"
            }

            return errors;
        }
    })

    return <>
        <div className="container py-5">
            <h2>Login Form</h2>

            <div style={{ "display": "none" }} className="errMsg alert alert-danger text-center">email not exit</div>
            <div style={{ "display": "none" }} className="sucMsg alert alert-success text-center">welcome back</div>

            <form onSubmit={formik.handleSubmit}>
                <div className="email my-3">
                    <label htmlFor="email">email</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.email} type="email" id="email" className="form-control" placeholder="email.." />
                    {formik.errors.email && formik.touched.email ? <div className="alert alert-danger text-center">{formik.errors.email}</div> : ""}
                </div>
                <div className="password my-3">
                    <label htmlFor="password">password</label>
                    <input onBlur={formik.handleBlur} onChange={formik.handleChange} value={formik.values.password} type="password" id="password" className="form-control" placeholder="password.." />
                    {formik.errors.password && formik.touched.password ? <div className="alert alert-danger text-danger">{formik.errors.password}</div> : ""}
                </div>
                <button type="submit" className="btn btn-outline-primary">Login</button>
            </form>
        </div>
    </>

}