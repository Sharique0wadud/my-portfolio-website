import React from 'react';
import { GitPullRequest, Code2, Flame, GitFork, BookOpen } from 'lucide-react';

export default function GithubSection() {
  // Generate mock contributions calendar squares (53 weeks * 7 days = 371 squares)
  const generateContributions = () => {
    const contributionData = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Starting date: 371 days ago
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 371);

    for (let i = 0; i < 371; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);

      // Generate a mock commit count based on random weighted factors (more activity on weekdays)
      const day = currentDate.getDay();
      const isWeekend = day === 0 || day === 6;
      let count = 0;
      
      const rand = Math.random();
      if (isWeekend) {
        count = rand > 0.8 ? Math.floor(Math.random() * 3) : 0;
      } else {
        count = rand > 0.4 ? Math.floor(Math.random() * 6) + 1 : 0;
      }

      // Contribution levels (0 to 4)
      let level = 0;
      if (count > 0 && count <= 2) level = 1;
      else if (count > 2 && count <= 4) level = 2;
      else if (count > 4 && count <= 6) level = 3;
      else if (count > 6) level = 4;

      const dateString = `${months[currentDate.getMonth()]} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
      
      contributionData.push({
        date: dateString,
        count,
        level,
      });
    }
    return contributionData;
  };

  const contributions = generateContributions();

  const stats = [
    { label: 'Total Commits', value: '842 Commits', icon: <GitPullRequest size={20} />, color: '#00F5FF' },
    { label: 'Repositories', value: '24 Projects', icon: <GitFork size={20} />, color: '#7C3AED' },
    { label: 'Coding Streak', value: '150 Days', icon: <Flame size={20} />, color: '#00F5FF' },
  ];

  const languages = [
    { name: 'JavaScript', percentage: 50, color: '#00F5FF' },
    { name: 'React (JSX)', percentage: 30, color: '#7C3AED' },
    { name: 'SQL / Databases', percentage: 15, color: '#10B981' },
    { name: 'HTML & CSS', percentage: 5, color: '#F59E0B' },
  ];

  return (
    <section id="github" className="section github-section">
      <div className="container github-container">
        {/* Header */}
        <div className="section-header reveal active">
          <span className="subtitle">OPEN SOURCE</span>
          <h2 className="title gradient-text">GitHub Activities</h2>
        </div>

        {/* Top: Contributions Grid Calendar */}
        <div className="github-calendar-panel glass-panel reveal active">
          <div className="calendar-header">
            <h3 className="panel-title">Contribution Calendar</h3>
            <span className="panel-sub">371 days of active engineering development</span>
          </div>

          {/* Scrollable grid container */}
          <div className="calendar-grid-wrapper">
            <div className="calendar-months-row">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
              <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
            </div>
            
            <div className="calendar-grid">
              {contributions.map((day, idx) => (
                <div
                  key={idx}
                  className={`calendar-square level-${day.level}`}
                  data-tooltip={`${day.count} commit${day.count !== 1 ? 's' : ''} on ${day.date}`}
                />
              ))}
            </div>
          </div>

          <div className="calendar-footer">
            <span className="less">Less</span>
            <div className="level-indicator level-0" />
            <div className="level-indicator level-1" />
            <div className="level-indicator level-2" />
            <div className="level-indicator level-3" />
            <div className="level-indicator level-4" />
            <span className="more">More</span>
          </div>
        </div>

        {/* Bottom split: Stats Counters & Most Used Languages */}
        <div className="github-split-grid">
          {/* Left: Repos and Commits Counters */}
          <div className="github-stats-column">
            {stats.map((stat, i) => (
              <div key={i} className="github-stat-card glass-panel reveal active" style={{ '--index': i }}>
                <div className="github-stat-icon-box" style={{ color: stat.color, borderColor: `${stat.color}30` }}>
                  {stat.icon}
                </div>
                <div className="github-stat-info">
                  <span className="github-stat-label">{stat.label}</span>
                  <h4 className="github-stat-value">{stat.value}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Most Used Languages */}
          <div className="github-languages-panel glass-panel reveal active">
            <h3 className="panel-title">Most Used Languages</h3>
            <p className="panel-sub">Breakdown of codebase language volume</p>

            <div className="languages-chart-wrapper">
              {/* Circular donut display */}
              <div className="languages-donut" />

              {/* Progress bars list */}
              <div className="languages-progress-list">
                {languages.map((lang, idx) => (
                  <div key={idx} className="lang-progress-item">
                    <div className="lang-progress-labels">
                      <span className="lang-name">
                        <span className="lang-indicator-dot" style={{ backgroundColor: lang.color }} />
                        {lang.name}
                      </span>
                      <span className="lang-percentage">{lang.percentage}%</span>
                    </div>
                    
                    <div className="lang-progress-track">
                      <div
                        className="lang-progress-fill"
                        style={{
                          width: `${lang.percentage}%`,
                          backgroundColor: lang.color,
                          boxShadow: `0 0 8px ${lang.color}50`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
