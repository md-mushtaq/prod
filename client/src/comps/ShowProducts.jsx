import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Table, Badge, Spinner, Button } from "reactstrap";
import { loadProducts } from "../slice/productsSlice"

export default function ShowProducts() {
    const dispatch = useDispatch()

    const myProductStatus = useSelector((state) => state.myStore.status)
    const myProducts = useSelector((state) => state.myStore.products)
    // let sortedProducts = [...myProducts].sort((a, b) => b.code - a.code)
    // console.log(sortedProducts)

    const show = () => {
        if (myProductStatus == "idle") {
            dispatch(loadProducts())
        }
    }

    useEffect(() => {
        // show()
        dispatch(loadProducts())
    }, [])

    const delProduct = (pCode) => {
        alert(pCode)
    }
    return (
        <>
            <Container>
                {
                    myProductStatus == "loading" &&
                    <>
                        <Container className="d-flex justify-content-center align-items-center vh-100">
                            {/* <Button color="primary" disabled > */}
                            <Spinner color="primary" style={{ height: "100px", width: "100px" }}>
                                Loading...
                            </Spinner>
                            {/* </Button> */}
                        </Container>

                    </>
                }

                {
                    // myProductStatus == "success" &&
                    <>
                        <Table className="table-bordered table-striped">
                            <thead className="table-dark">
                                <tr>
                                    <th>#</th>
                                    <th>CODE</th>
                                    <th>TITLE</th>
                                    <th>PRICE</th>
                                    <th>IMAGE</th>
                                    <th>CATEGORY</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    // myProducts.sort((a, b) => a.code - b.code)
                                    myProducts.map(
                                        (prod, index) => {
                                            return (
                                                <>
                                                    <tr>
                                                        <td>{index + 1}</td>
                                                        <td>{prod.code}</td>
                                                        <td>{prod.title} {
                                                            (prod.isNewProd == true) ? <Badge color="primary">New</Badge> : null
                                                        }</td>
                                                        <td>{prod.price}</td>
                                                        <td><img src={prod.image} style={{ height: "50px" }} /></td>
                                                        <td>{prod.category}</td>
                                                        <td>
                                                            <button className="btn btn-danger" onClick={() => delProduct(prod.code)}>Delete</button>
                                                        </td>
                                                    </tr>
                                                </>
                                            )
                                        }
                                    )
                                }
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={7} className="table-dark">sdfsdfsdf</td>
                                </tr>
                            </tfoot>
                        </Table>
                    </>
                }

            </Container>
        </>
    )
}