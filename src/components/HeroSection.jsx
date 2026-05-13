import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <h1 className="hero-title">艺境装饰设计有限公司</h1>
        <p className="hero-subtitle">用心设计每一个空间，让家成为理想的模样</p>
        <p className="hero-desc">专注住宅与商业空间设计施工，提供全案设计、硬装施工、软装搭配一站式服务</p>
        <Link to="/contact" className="btn-primary hero-btn">免费咨询</Link>
      </div>
    </section>
  );
}
