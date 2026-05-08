import "./ServicePage.css"
import Button from "../components/button/button";
import { Navigate } from "react-router-dom";

const services = [
    {
        id: "frontend",
        title: "Frontend Development",
        description:
            "I build responsive and modern user interfaces using React and JavaScript, ensuring smooth performance and a seamless user experience across all devices.",
    },
    {
        id: "fullstack",
        title: "Full Stack Development",
        description:
            "I develop complete web applications, handling both frontend and backend, including API integration, database management, and deployment.",
    },
    {
        id: "backend",
        title: "Backend Development",
        description:
            "I create secure and scalable backend systems using Node.js and Express, focusing on efficient data handling and API performance.",
    },
];

const skills = [
    { id: 1, name: "React" },
    { id: 2, name: "CSS" },
    { id: 3, name: "Node.js" },
    { id: 4, name: "Express" },
    { id: 5, name: "MongoDB" },
    { id: 6, name: "PostgreSQL" }
];

const reasons = [
    { id: 1, text: "Clean and maintainable code" },
    { id: 2, text: "Strong problem-solving approach" },
    { id: 3, text: "Focus on performance and usability" },
    { id: 4, text: "Quick learner and adaptable" }
];

const ServicePage = () => {
    return (
        <>

            <div className="SP_wrapper">
                <div className="SP_overlay"></div>
                <div className="SP_wholecontent">

                    <div className="SP_head">
                        I provide web development services focused on building fast, scalable, and user-friendly applications that solve real-world problems.
                    </div>

                    <div className="SP_service_cards">
                        {services.map((service) => (
                            <div key={service.id} className="SP_card">
                                <div className="SP_title">{service?.title || "No Title"}</div>
                                <div className="SP_desciption">{service?.description || "No Description Available"}</div>
                            </div>
                        ))}
                    </div>

                    <div className="SP_technologies">
                        <div className="SP_techstack">Technologies i work with </div>
                        <div className="SP_technologies_whole_cont">
                        {skills.map((skill) =>
                            <div key={skill.id} className="SP_technologies_div">{skill?.name || "Loading.."}</div>
                        )}
                        </div>
                    </div>

                    <div className="SP_pumps">
                        <div className="SP_pumps_head">why choose me</div>
                        {reasons.map((reason) =>
                            <div key={reason.id} className="SP_pumps_head_text">{reason?.text || "Something went wrong.."}</div>
                        )}
                    </div>

                    <div className="SP_contact">
                        <div className="SP_contact_ques">
                            Have a project in mind?
                        </div>
                        <div className="SP_contact_ans">
                            Let's build something great together.
                        </div>
                        <Button className="SP_button" btncontent="contact me" onClick={() => navigate('/contact')}/>
                    </div>
                </div>
            </div>

        </>

    )
}

export default ServicePage
