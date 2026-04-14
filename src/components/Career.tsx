import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>10th | MP Board</h4>
                <h5>Shaheed Bhagat Singh Convent, Dharampuri</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Completed 10th grade with an aggregate of 89% under MP Board board.
              Built a strong foundation in mathematics and science.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>12th | MP Board</h4>
                <h5>Shaheed Bhagat Singh Convent, Dharampuri</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Completed 12th grade with an aggregate of 80.8% under MP Board.
              Developed a strong interest in Computer Science and programming.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Computer Science Engineering</h4>
                <h5>Prestige Institute of Engineering Management and Research, Indore</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in CSE (2023–2027). Building AI/ML
              projects, doing data analysis, and earning certifications in C,
              C++, and Data Structures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;