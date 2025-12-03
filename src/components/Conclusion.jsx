import './Section.css'

function Conclusion() {
  return (
    <div className="section-container">
      <h2 className="section-subtitle">Conclusions and Future Work</h2>
      
      <div className="section-content">
        <p className="section-text">
          Our analysis highlights the strong influence of socioeconomic factors on college attendance at selective U.S. institutions. 
          Across both elite colleges broadly and Ivy Plus colleges specifically, we find that higher parental income is consistently 
          associated with higher attendance rates, even among academically qualified students. Additionally, residency status plays a 
          significant role, particularly for public colleges, where out-of-state students often have higher attendance rates than 
          in-state students. Finally, differences in attendance patterns based on SAT scores and college tier further reinforce how 
          access to higher education is shaped by multiple structural factors.
        </p>

        <p className="section-text">
          While our findings shed light on these important relationships, there are still open questions that could be explored with 
          future work. For example, we could not assess how financial aid packages influence attendance decisions, which could be a 
          major factor for lower-income students. Another limitation is that the dataset focuses only on selective colleges, meaning 
          we cannot generalize our conclusions to community colleges or less selective institutions. Further analysis could incorporate 
          additional variables to better understand intersectional influences on the average student's college access. More advanced 
          statistical modeling could also help clarify the relative importance of income, test scores, and geography.
        </p>

        <div className="key-findings">
          <h3 className="findings-title">Key Findings</h3>
          <ul className="findings-list">
            <li>
              <strong>Income Disparity:</strong> Students from the highest income percentiles (90th percentile and above) are 
              significantly overrepresented in elite college populations, with Ivy Plus schools showing the steepest income gradient.
            </li>
            <li>
              <strong>Ivy Plus Access:</strong> Even among academically qualified students admitted to Ivy Plus colleges, those from 
              wealthier backgrounds are more likely to ultimately attend, with a correlation coefficient of 0.353 between income and 
              attendance.
            </li>
            <li>
              <strong>Residency Impact:</strong> Residency status plays a stronger role at public institutions, particularly selective 
              public colleges, where out-of-state students show higher attendance rates than in-state students.
            </li>
            <li>
              <strong>SAT Patterns:</strong> Highly Selective Private colleges show the greatest variation in attendance across SAT 
              bands, while Ivy Plus and Other Elite Schools have more consistent representation across score ranges.
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Conclusion

