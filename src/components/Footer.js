import { Container, Row, Col } from "react-bootstrap";
import logo from "../assets/imgs/logo2.png";
import navIcon1 from '../assets/imgs/nav-icon1.svg';
import navIcon2 from '../assets/imgs/github.png';
import { Navbar} from "react-bootstrap";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col size={12} sm={6}>
            <Navbar.Brand href="/" className="Navlogo">
            <img src={logo} alt="Logo" className="Navlogo" />
            </Navbar.Brand>
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/marwa-helmy-1790721ba/" target="blank"><img src={navIcon1} alt="" /></a>
              <a href="https://github.com/MarwaHelmy999" target="blank"><img src={navIcon2} alt="" /></a>
            </div>
            <p>Copyright 2025.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}