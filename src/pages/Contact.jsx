import ContactForm from '../components/ContactForm';
import './Contact.css';

const info = [
  { icon: '📍', label: '公司地址', value: '上海市浦东新区世纪大道100号 环球金融中心35层' },
  { icon: '📞', label: '联系电话', value: '021-5888 6666' },
  { icon: '📧', label: '电子邮箱', value: 'contact@yijing-design.com' },
  { icon: '🕐', label: '营业时间', value: '周一至周日 9:00 - 18:00' },
];

export default function Contact() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">联系我们</h2>
        <p className="section-subtitle">期待与您的交流，开启美好家居之旅</p>

        <div className="contact-grid">
          {/* 公司信息 */}
          <div className="contact-info">
            <h3>联系方式</h3>
            <ul className="contact-info-list">
              {info.map((item) => (
                <li key={item.label} className="contact-info-item">
                  <span className="contact-info-icon">{item.icon}</span>
                  <div>
                    <span className="contact-info-label">{item.label}</span>
                    <p>{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="contact-map">
              <div className="map-placeholder">
                <span>🗺️</span>
                <p>上海市浦东新区世纪大道100号</p>
              </div>
            </div>
          </div>

          {/* 表单 */}
          <div className="contact-form-wrapper">
            <h3 style={{ marginBottom: 20, color: 'var(--primary)' }}>在线咨询</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
