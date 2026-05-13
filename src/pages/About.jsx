import './About.css';

const milestones = [
  { year: '2015', event: '公司成立，从一间小型工作室开始起步' },
  { year: '2017', event: '完成首个千万级商业空间项目' },
  { year: '2019', event: '设计团队规模突破30人，年服务客户超200家' },
  { year: '2021', event: '荣获"中国室内设计百强企业"称号' },
  { year: '2025', event: '业务覆盖全国20+城市，成功案例超1500个' },
];

const team = [
  { name: '陈明远', role: '创始人 / 设计总监', desc: '从事室内设计18年，曾获多项国内外设计大奖。' },
  { name: '林晓雨', role: '首席设计师', desc: '擅长现代简约与轻奢风格，作品多次登上《家居廊》。' },
  { name: '王建国', role: '工程总监', desc: '一级建造师，20年施工管理经验，把控每个项目的质量。' },
  { name: '赵梓涵', role: '软装设计师', desc: '毕业于中央美院，以独到的色彩搭配和材质运用见长。' },
];

const values = [
  { icon: '💎', title: '品质至上', desc: '不妥协、不将就，对每一个项目精益求精。' },
  { icon: '🤝', title: '诚信为本', desc: '透明的报价体系，所有材料明码标价，绝不偷工减料。' },
  { icon: '🌟', title: '创新驱动', desc: '持续学习国际前沿设计理念，为客户创造惊喜。' },
];

export default function About() {
  return (
    <>
      {/* 公司历程 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">发展历程</h2>
          <p className="section-subtitle">十年砥砺前行，用心做好每一个项目</p>
          <div className="timeline">
            {milestones.map((item, index) => (
              <div key={item.year} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <p>{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 核心团队 */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <h2 className="section-title">核心团队</h2>
          <p className="section-subtitle">一群热爱设计、追求极致的人</p>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.name[0]}</div>
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p>{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 核心价值观 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">核心价值观</h2>
          <p className="section-subtitle">指引我们前进的方向</p>
          <div className="values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
