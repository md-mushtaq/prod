import "bootstrap/dist/css/bootstrap.css"
import { Col, Container, Row } from "reactstrap"
import ShowProducts from "./comps/ShowProducts"
import AddProduct from "./comps/AddProduct"


function App() {
  return (
    <>
      <Container fluid className="bg-info-subtle min-vh-100 p-3">
        <Row>
          <Col><AddProduct /></Col>
          <Col><ShowProducts /></Col>
        </Row>
      </Container>
    </>
  )
}

export default App