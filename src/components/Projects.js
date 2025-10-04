import { Col, Container, Nav, Row, TabContainer, TabContent, TabPane } from "react-bootstrap"
import projImg1 from '../assets/imgs/com.jpg'
import projImg2 from '../assets/imgs/bakery3.jpg'
import projImg3 from '../assets/imgs/fashion 6.jpg'
import projImg4 from '../assets/imgs/dentistap.jpg'
import projImg5 from '../assets/imgs/project-img34.png'
import { ProjectCard } from "./ProjectCard"
import colorSharp2 from '../assets/imgs/color-sharp2.png'
import onlineShop from  '../assets/imgs/oonll (1).png'
import todolist from  '../assets/imgs/uuu (1).jpg'

export const Projects = () =>{
    const projects = [
        {
      title: "E-commerce",
      description: "E-commerce website using HTML , CSS , Bootstrap , JavaScript ",
      imgUrl: projImg1,
      link: "https://marwahelmy999.github.io/ECommerceApp/"
    },
    {
      title: "Bakery Shop",
      description: "Responsive website using HTML , CSS , Bootstrap",
      imgUrl: projImg2,
      link: "https://marwahelmy999.github.io/Bakery/"
    },
    {
      title: "Dental Clinic",
      description: "Responsive website using HTML , CSS , Bootstrap",
      imgUrl: projImg4,
      link: "https://marwahelmy999.github.io/Dentist-App/"
    },
    {
      title: "Template Design",
      description: "Responsive website using HTML , CSS , Bootstrap",
      imgUrl: projImg5,
      link: "https://marwahelmy999.github.io/App-fusion/"
    },
    {
      title: "Fashion Store",
      description: "Responsive website using HTML , CSS",
      imgUrl: projImg3,
      link: "https://marwahelmy999.github.io/Fashion-Store-_HTML-CSS/"
    }
    ]
    const ReactProjects = [
        {
            title: "Online Shopping",
            description: "responsive e-commerce front-end using React.js",
            imgUrl: onlineShop,
            link: "https://marwahelmy999.github.io/React-shopping-online/"
        },
        {
            title: "To do list",
            description: "Simple task manager using React.js",
            imgUrl: todolist,
            link: "https://marwahelmy999.github.io/ToDoList_React/"
        }
    ]
    return (
        <section className="project" id="project">
            <Container>
                <Row>
                    <Col>
                        <h2>Projects</h2>
                        <p>Here are some of the front-end projects I've worked on,
                           showcasing my skills in creating responsive, user-friendly web interfaces
                        </p>
                        <TabContainer id="projects-tabs" defaultActiveKey="first">
                            <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                                <Nav.Item>
                                <Nav.Link eventKey="first">Tab 1</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                <Nav.Link eventKey="second">Tab 2</Nav.Link>
                                </Nav.Item>
                            </Nav>
                            <TabContent>
                                <TabPane eventKey="first">
                                    <Row className="justify-content-center">
                                        {
                                            projects.map((project , index)=>{
                                                return(
                                                        <ProjectCard key={index} {...project}/>
                                                )
                                            })
                                        }
                                    </Row>
                                </TabPane>
                                <TabPane eventKey="second">
                                    <Row className="text-center justify-content-center react-projects">
                                        <span>React Projects 😊</span>
                                        {
                                            ReactProjects.map((project , index)=>{
                                                return(
                                                    <ProjectCard key={index}{...project}/>
                                                )
                                            })
                                        }
                                    </Row>
                                </TabPane>
                            </TabContent>
                        </TabContainer>
                        
                    </Col>
                </Row>
            </Container>
            <img className="background-image-right" src={colorSharp2} />
        </section>
    )
}