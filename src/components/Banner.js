import { useState, useEffect } from "react"
import { Col, Container, Row } from "react-bootstrap"
import { ArrowRightCircle } from "react-bootstrap-icons"
import HeaderImage from '../assets/imgs/Launching-amico.svg'

export const Banner = () =>{
    const [LoopNum , setLoopNum] = useState(0)
    const [IsDeleting , setIsDeleting] = useState(false)
    const toRotate = ["Welcome to my portfolio" , "I am Front-end Developer"]
    const [text , setText] = useState('')
    const period = 2000
    const [Delta , setDelta] = useState(300 - Math.random() * 100)
    useEffect(()=>{
        let ticker = setInterval(() => {
            tick()
        }, Delta);
        return () => {clearInterval(ticker)}
    }, [text])
    const tick = ()=>{
        let i = LoopNum % toRotate.length
        let fullText = toRotate[i]
        let updatedText = IsDeleting ? fullText.substring(0 , text.length -1):fullText.substring(0 , text.length + 1)  
        setText(updatedText)
        if (IsDeleting){
            setDelta(prevDelta => prevDelta / 2)
        }
        if(!IsDeleting && updatedText === fullText){
            setIsDeleting(true)
            setDelta(period)
        }
        else if(IsDeleting && updatedText === ''){
            setIsDeleting(false)
            setLoopNum(LoopNum + 1)
            setDelta(500)
        }
    }
    return (
        <section className="banner" id="home">
            <Container>
                <Row className="align-items-center">
                    <Col xs= {12} md = {6} xl = {7}>
                        <span className="tagline">Marwa Helmy</span>
                        <h1 className="txt-rotate">{``} <span className="wrap">{text}</span></h1>
                        <p>
                            I am a junior Front-End Developer with a strong interest in building responsive and user-friendly web interfaces.
                            I have acquired foundational knowledge in HTML, CSS, and Bootstrap, which enables me to create well-structured and visually appealing web pages. 
                            Additionally, I have started working with JavaScript to add interactivity and enhance the user experience. 
                            I am currently focused on improving my skills through continuous learning and hands-on projects, with the goal of becoming a professional front-end developer
                            I have started learning React and am currently working on improving my skills to use it professionally
                        </p>
                        <button  onClick={() => console.log('connect')}> <a className="connect-link" href="https://mail.google.com/mail/?view=cm&to=marwa.salah99@eng-st.cu.edu.eg" target="blank">Let’s connect</a> <ArrowRightCircle size={25}/></button>
                    </Col>
                    <Col xs= {12} md = {6} xl = {5}>
                        <img src={HeaderImage} alt="Header image"></img>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}