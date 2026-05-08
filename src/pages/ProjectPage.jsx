import "./ProjectPage.css";
import { useEffect, useState } from "react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Button from "../components/button/button";

const ProjectPage = () => {

  const scrollRef = useRef(null)

  const handleWheel = (e) =>{
    if(scrollRef.current) {
      e.preventDefault();
      scrollRef.current.scrollLeft +=deltaY;
    }
  };

  const navigate = useNavigate();
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/projects");

        setProjects(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProjects();
  }, []);

  const featuredprojects = projects.filter((project) => project.featured)
  const allprojects = projects.filter((project) => !project.featured)

  return (
    <>
      <div className="PP_wrapper">

        <div className="PP_overlay"></div>

        <div className="PP_wholecontent">


          <div className="PP_head">
            <div className="PP_head_top">top projects</div>
            <div className="PP_top_project_container_wrapper">

            {featuredprojects.map((project) =>
              <div key={project._id} className="PP_head_top_project">
                <div className="PP_title">{project.title}</div>
                <div className="PP_description">{project.description}</div>
                <div className="PP_tech_cont">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="PP_tech">{tech}</span>
                  ))}
                </div>
                <div className="PP_top_buttons">
                  <Button className="PP_button" btncontent="live demo" onClick={() => window.open(project.liveLink, "_blank")}/>
                  <Button className="PP_button" btncontent ="view details" onClick={() => navigate(`/projects/${project.slug}`)}/>
                </div>
              </div>
            )}
            </div>
          </div>

          <div className="PP_allprojects">
            <div className="PP_all_content">all projects</div>
            <div className="PP_all_projects_wrapper" ref={scrollRef} onWheel={handleWheel}>

            {allprojects.map((project) =>
              <div key={project._id} className="PP_allproject">
                <div className="PP_all_title">{project.title}</div>
                <div className="PP_all_description">{project.description}</div>
                <div className="PP_alltech_cont">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="PP_all_tech">{tech}</span>
                  ))}
                </div>
                <div className="PP_all_buttons">
                  <Button className="PP_button" btncontent="live demo" demo onClick={() => window.open(project.liveLink, "_blank")}/>
                  <Button className="PP_button" btncontent="view details" onClick={() => navigate(`/projects/${project.slug}`)}/>
                </div>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectPage
