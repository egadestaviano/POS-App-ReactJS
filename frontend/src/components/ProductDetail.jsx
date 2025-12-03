import { useEffect, useState } from "react";
import { Col, Row, Form, InputGroup } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getProduct, searchProducts } from "../features/ProductSlice.js";
import CardComponent from "./CardComponent.jsx";
import axios from "axios";
import { inputCart, updateCart } from "../features/CartSlice.js";
import { FaSearch } from "react-icons/fa";

const ProductDetail = () => {
  const products = useSelector((state) => state.product.data);
  const loading = useSelector((state) => state.product.loading);
  const error = useSelector((state) => state.product.error);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(getProduct());
  }, [dispatch]);

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term.trim() === "") {
      dispatch(getProduct());
    } else {
      dispatch(searchProducts(term));
    }
  };

  const setCart = async (product) => {
    const response = await axios.get(`/carts?productId=${product.id}`);
    if (response.data && response.data.length > 0) {
      // update cart
      const orderItem = response.data[0];
      orderItem.qty = parseInt(orderItem.qty) + 1;
      orderItem.totalPrice =
        parseInt(orderItem.price) * parseInt(orderItem.qty);
      dispatch(updateCart(orderItem));
    } else {
      // insert cart
      const orderItem = {
        qty: 1,
        price: product.price,
        name: product.name,
        totalPrice: product.price,
        note: "",
        productId: product.id,
      };
      dispatch(inputCart(orderItem));
    }
  };

  return (
    <>
      <Col md={7}>
        <h4>Product Detail</h4>
        {error ? error : ""}
        <hr />
        {/* Search Input */}
        <Form.Group className="mb-3">
          <InputGroup>
            <InputGroup.Text>
              <FaSearch />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search products by name or code..."
              value={searchTerm}
              onChange={handleSearch}
            />
          </InputGroup>
        </Form.Group>
        <Row>
          {products ? (
            products.map((item) => (
              <CardComponent key={item.id} product={item} setCart={setCart} />
            ))
          ) : loading ? (
            <p>Loading...</p>
          ) : (
            <p>No data</p>
          )}
        </Row>
      </Col>
    </>
  );
};

export default ProductDetail;