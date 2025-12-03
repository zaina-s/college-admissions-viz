import './Section.css'

function Introduction() {
  return (
    <div className="section-container">
      <h1 className="section-title">
        Unlocking Opportunity: How Income, Scores, and Location Shape Access to Elite Colleges
      </h1>
      
      <div className="authors">
        <p className="author-label">Author:</p>
        <p className="author-names">Zaina Saif</p>
      </div>

      <div className="section-content">
        <h2 className="section-subtitle">Introduction</h2>
        
        <p className="section-text">
          This project examines a large-scale dataset on U.S. college admissions, attendance, and socioeconomic background, 
          compiled from the CMU Statistics GitHub. The dataset tracks students entering 139 selective colleges—including 
          Ivy League and other elite institutions—between 2010 and 2015. Each data point represents an individual student, 
          linking their college outcomes to parental income, standardized test scores, college tier, and residency status.
        </p>

        <p className="section-text">
          Key variables include the parental income bracket (par_income_bin), attendance rates (attend), relative admission 
          rates conditional on applying (rel_att_cond_app), application rates (rel_apply), SAT-based attendance rates 
          (attend_sat and rel_attend_sat), college tier classification (tier_name), and in-state versus out-of-state 
          residency (in_state, out_state).
        </p>

        <p className="section-text">
          Guided by this dataset, our project investigates four main research questions:
        </p>

        <ul className="research-questions">
          <li>
            <strong>How does parental income influence overall access to elite colleges?</strong>
          </li>
          <li>
            <strong>To what extent does parental income influence attendance given admission to Ivy Plus colleges, 
            even when academic qualifications are similar?</strong>
          </li>
          <li>
            <strong>How does residency status impact attendance rates, particularly across public and private college tiers?</strong>
          </li>
          <li>
            <strong>How do attendance patterns differ across college tiers based on SAT performance?</strong>
          </li>
        </ul>

        <p className="section-text">
          Together, these questions aim to uncover how socioeconomic and institutional factors shape college access 
          and enrollment outcomes.
        </p>
      </div>
    </div>
  )
}

export default Introduction

