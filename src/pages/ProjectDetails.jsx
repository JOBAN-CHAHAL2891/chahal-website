import "./ProjectDetails.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Button from "../components/button/button";

const ProjectDetails = () => {

  const { slug } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/projects/${slug}`);
        setProject(data)
      } catch (error) {
        console.log(error);
      }
    };
    fetchProject();
  }, [slug]);

  if (!project) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="PD_body">
        <div className="PD_content">

          <div className="PD_title">{project.title}</div>

          <div className="PD_description">{project.description} </div>

          <div className="PD_tech_cont">{project.tech.map((tech, index) => (
            <span key={index} className="PD_tech">{tech}</span>
          ))}
          </div>

          <div className="PD_problem_cont">
            <div className="PD_head"> Problem </div>
            <div className="PD_problem"> {project.problem} </div>
          </div>
          <div className="PD_solution_cont">
            <div className="PD_head"> Solution</div>

            <div className="PD_solution">{project.solution} </div>

          </div>

          <div className="PD_buttons">
            <Button btncontent="View Live" onClick={() => window.open(project.liveLink, "_blank")}/>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectDetails