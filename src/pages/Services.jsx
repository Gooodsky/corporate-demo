import ServiceCard from '../components/ServiceCard';
import './Services.css';

const services = [
  {
    icon: 'fullhouse',
    title: '全屋定制',
    description: '从空间规划到细节落地，提供完整的家居设计方案。硬装、软装一站式服务，让您拎包入住。',
  },
  {
    icon: 'renovation',
    title: '旧房翻新',
    description: '老房改造专家，解决墙面老化、水电隐患、户型不合理等问题，让旧居焕发新生。',
  },
  {
    icon: 'commercial',
    title: '商业空间设计',
    description: '办公室、餐饮、店铺等商业空间设计施工，提升品牌形象和空间利用率。',
  },
  {
    icon: 'soft',
    title: '软装设计',
    description: '专业软装搭配，从家具选型到窗帘布艺，从灯光设计到饰品摆放，营造完美氛围。',
  },
  {
    icon: 'kitchen',
    title: '厨卫改造',
    description: '厨房和卫生间是家中使用频率最高的空间，我们为您打造美观实用、防水防潮的厨卫空间。',
  },
  {
    icon: 'partial',
    title: '局部装修',
    description: '不需要全屋翻新？我们提供墙面刷新、地板更换、吊顶改造等灵活的局部装修服务。',
  },
];

const process = [
  { step: '01', title: '需求沟通', desc: '了解您的喜好、预算和功能需求' },
  { step: '02', title: '方案设计', desc: '出效果图与施工图，反复沟通至满意' },
  { step: '03', title: '合同签订', desc: '明确报价、工期，保障双方权益' },
  { step: '04', title: '施工管理', desc: '专业监理全程跟进，定期汇报进度' },
  { step: '05', title: '验收交付', desc: '逐项验收，满意后交付使用' },
];

export default function Services() {
  return (
    <>
      {/* 服务项目 */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">服务项目</h2>
          <p className="section-subtitle">一站式装修解决方案，满足您的多样化需求</p>
          <div className="services-grid">
            {services.map((svc) => (
              <ServiceCard
                key={svc.title}
                icon={svc.icon}
                title={svc.title}
                description={svc.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 服务流程 */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <h2 className="section-title">服务流程</h2>
          <p className="section-subtitle">透明化流程，让您随时掌握项目进展</p>
          <div className="process-timeline">
            {process.map((p, index) => (
              <div key={p.step} className="process-item">
                <div className="process-number">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                {index < process.length - 1 && <div className="process-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
