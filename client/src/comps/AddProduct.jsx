import { Container } from "reactstrap";
import { Formik, Form, Field, ErrorMessage } from "formik"
import { useState } from "react";
import { addProduct, loadProducts } from "../slice/productsSlice";
import { useDispatch, useSelector } from "react-redux"
import * as yup from "yup"

export default function AddProduct() {
    const [a, setA] = useState(new Date())
    const dispatch = useDispatch()
    const addStatus = useSelector((state) => state.myStore.status)

    const initialValues = {
        code: "",
        title: "",
        des: "",
        oldPrice: "",
        price: "",
        brand: "",
        image: "",
        isNewProd: true,
        category: "Electronics"
    }

    const validationSchema = yup.object(
        {
            code: yup.number("Code Must be Number !").required("Code Cant be Empty !"),
            title: yup.string().required("Title cant be empty !"),
            oldPrice : yup.number("Only number allowed !").min(0.5, "0.5 is the least value!").required("Cant be empty!"),
            price : yup.number("Only number allowed !").min(0.5, "0.5 is the least value!").required("Cant be empty!")
        }
    )

    const handleSubmit = (values, { resetForm }) => {
        // const newProduct = {
        //     ...values,
        //     code: Number(values.code),
        //     oldPrice: Number(values.oldPrice),
        //     price: Number(values.price)
        // };

        //console.log("Product:", newProduct);
        // dispatch(addProduct(newProduct))
        //dispatch(loadProducts())

        dispatch(addProduct(values))
        //Reset the form after submission
        resetForm();
    };

    return (
        <>
            <Container>
                <div className="container mt-4">
                    <h2 className="text-primary mb-4">Add Product - {a.toDateString()}</h2>

                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        <Form className="card p-4 shadow">

                            <div className="row p-3">
                                <div className="col-6">
                                    <label className="form-label">Product Code</label>
                                    <Field
                                        name="code"
                                        type="number"
                                        className="form-control"
                                    />
                                    <ErrorMessage name="code" component="p" className="text-danger" />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Title</label>
                                    <Field
                                        name="title"
                                        type="text"
                                        className="form-control"
                                    />
                                    <ErrorMessage name="title" component="p" className="text-danger" />
                                </div>

                            </div>



                            <div className="p-3">
                                <label className="form-label">Description</label>
                                <Field
                                    name="des"
                                    as="textarea"
                                    className="form-control"
                                    rows="3"
                                />
                            </div>

                            <div className="row p-3">
                                <div className="col-6">
                                    <label className="form-label">Old Price</label>
                                    <Field
                                        name="oldPrice"
                                        type="number"
                                        className="form-control"
                                        step="0.01"
                                    />
                                    <ErrorMessage name="oldPrice" component="p" className="text-danger" />
                                </div>

                                <div className="col-6">
                                    <label className="form-label">Current Price</label>
                                    <Field
                                        name="price"
                                        type="number"
                                        className="form-control"
                                        step="0.01"
                                    />
                                    <ErrorMessage name="price" component="p" className="text-danger" />
                                </div>
                            </div>

                            <div className="row p-3">
                                <div className="col-6">
                                    <label className="form-label">Brand</label>
                                    <Field
                                        name="brand"
                                        type="text"
                                        className="form-control"
                                    />
                                </div>
                                <div className="col-6">
                                    <label className="form-label">Category</label>
                                    <Field
                                        name="category"
                                        as="select"
                                        className="form-select"
                                    >
                                        <option value="Electronics">Electronics</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Home Decoration">Home Decoration</option>
                                        <option value="Equipments">Equipments</option>
                                        <option value="Beauty Product">Beauty Product</option>
                                    </Field>
                                </div>



                            </div>
                            <div className="p-3">
                                <label className="form-label">Image URL</label>
                                <Field
                                    name="image"
                                    type="url"
                                    className="form-control"
                                />
                            </div>



                            <div className="p-3">
                                <Field
                                    name="isNewProd"
                                    type="checkbox"
                                    className="form-check-input"
                                    id="isNewProd"
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor="isNewProd"
                                >
                                    Is New Product?
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Add Product - {addStatus}
                            </button>

                            {/* {
                                (addStatus === "idle") &&
                                <>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Add Product
                                    </button>
                                </>
                            } */}



                            {/* {
                                (addStatus === "working") &&
                                <>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Add Product
                                    </button>
                                </>
                            } */}

                        </Form>
                    </Formik>
                </div>
            </Container>
        </>
    )
}