import { Container, Row , Col } from "react-bootstrap"
import contactImg from "../assets/imgs/contact-img.svg"
export const Contacts = ()=>{
    return(
        <section className="contact" id="contact">
            <Container>
                <Row className = "align-items-center">
                    <Col md = {6}>
                        <img src={contactImg} alt="Contact Us"/>
                    </Col>
                    <Col md = {6} >
                        <h2 className="Get-In-Touch">Get In Touch </h2>
                        <div className="email-box">
                            <p>You can reach me via email at</p>
                            <h2>[marwa.salah99@eng-st.cu.edu.eg]</h2>
                        </div>
                        
                    </Col>
                </Row>
            </Container>
        </section>
    )
}