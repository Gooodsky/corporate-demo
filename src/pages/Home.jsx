import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import './Home.css';

const advantages = [
  {
    icon: '🎨',
    title: '设计专业',
    desc: '资深设计师团队，一对一量身定制方案，确保每个空间兼具美学与实用。',
  },
  {
    icon: '🔨',
    title: '施工精良',
    desc: '自有施工团队，严格遵循工艺标准，用料环保，工程质量可追溯。',
  },
  {
    icon: '🛡️',
    title: '售后无忧',
    desc: '五年质保，终身维护。一个电话，24小时内响应，让您无后顾之忧。',
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* 公司简介 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">关于艺境装饰</h2>
          <p className="section-subtitle">让设计回归生活本源</p>
          <div className="intro-text">
            <p>
              艺境装饰设计有限公司成立于2015年，是一家集室内设计、施工、软装配套于一体的专业装饰企业。
              我们拥有一支经验丰富的设计团队和高素质的施工队伍，致力于为每位客户打造个性化、高品质的理想空间。
            </p>
            <p>
              秉承"设计即生活"的理念，我们注重每一个细节，从空间布局到材质选择，从色彩搭配到灯光设计，
              力求在每一个项目中做到尽善尽美。
            </p>
          </div>
        </div>
      </section>

      {/* 核心优势 */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <h2 className="section-title">为什么选择我们</h2>
          <p className="section-subtitle">三大核心优势，给您放心保障</p>
          <div className="advantages-grid">
            {advantages.map((item) => (
              <div key={item.title} className="advantage-card">
                <div className="advantage-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-content">
          <h2>准备好改造您的空间了吗？</h2>
          <p>立即联系我们，获取免费设计方案和报价</p>
          <Link to="/contact" className="btn-primary">免费咨询</Link>
        </div>
      </section>
    </>
  );
}
