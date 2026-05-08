import "./HomePage.css"
import Button from "../components/button/button"

const HomePage = () => {
  return (
    <>
      <div className="HP_wrapper">

        <video autoPlay loop muted playsInline className="HP_video dark_video"><source src="/video/final.mp4" /></video>
        <video autoPlay loop muted playsInline className="HP_video light_video"><source src="/video/white.mp4" /></video>

        <div className="HP_overlay"></div>

        <div className="HP_content">


          <div className="HP_head">
            <div className="HP_head_intro">my name is</div>
            <div className="HP_head_name"><span>Joban</span>preet Singh <span>Chahal</span></div>
          </div>
          <div className="HP_body">
            <div className="HP_body_text1">full stack</div>
            <div className="HP_body_text2">developer</div>
          </div>
          <div className="HP_image"> <img src="/images/black.jpeg"></img> </div>
          <div className="HP_status_cont">
            <div className="HP_status">current status</div>
            <div className="HP_status_signal">available</div>
          </div>
          <div className="HP_contact">have something in mind ?</div>
          <Button btncontent="let's talk" className="HP_button" />

          <div className="HP_into">
            I'm a Full Stack Developer focused on building fast, responsive, and scalable web applications. I specialize in creating clean user interfaces and efficient backend systems using modern technologies.
          </div>

          <div className="HP_divider">
            <div className="HP_divider_part1">
              <div className="HP_skills">skills</div>
              <div className="HP_skills_cont">
                <ul className="HP_skills_frontend">frontend
                  <li>html</li>
                  <li>css</li>
                  <li>javascript</li>
                  <li>react</li>
                </ul>
                <ul className="HP_skills_backend">backend
                  <li>node.js</li>
                  <li>express.js</li>
                </ul>
                <ul className="HP_skills_database">database
                  <li>mongodb</li>
                  <li>postgres</li>
                </ul>
              </div>
            </div>
            <div className="HP_divider_part2">
              <div className="HP_other_tools">
                <div className="HP_other_tools_div"> Tools i use</div>
                <ul>
                  <li>github</li>
                  <li>vs code</li>
                  <li>postman</li>
                </ul>
              </div>
            </div>
          </div>

          <ul className="HP_strengths">
            <li>Build <span>responsive</span> and <span>user-friendly</span> web applications </li>
            <li>Develop RESTful <span>APIs</span> and backend logic</li>
            <li><span>Design clean</span> and <span>modern UI</span> interfaces </li>
            <li><span>Optimize</span> performance and usability</li>
          </ul>

          <div className="HP_current">
            Currently, I am focused on improving my full-stack development skills and looking for opportunities where I can contribute, learn, and grow as a developer.
          </div>
          <Button className="HP_button" btncontent="contact" />
        </div>
      </div>
    </>
  )
}

export default HomePage
