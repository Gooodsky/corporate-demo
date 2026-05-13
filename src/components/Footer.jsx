import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <h3 className="footer-logo">艺境装饰</h3>
          <p>专注于高品质室内设计与施工，让每一个空间都成为艺术品。</p>
        </div>

        <div className="footer-col">
          <h4>快速导航</h4>
          <ul>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/about">关于我们</Link></li>
            <li><Link to="/services">服务项目</Link></li>
            <li><Link to="/contact">联系我们</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>联系方式</h4>
          <ul className="footer-contact">
            <li>地址：上海市浦东新区世纪大道100号</li>
            <li>电话：021-5888 6666</li>
            <li>邮箱：contact@yijing-design.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} 艺境装饰设计有限公司 版权所有</p>
        </div>
      </div>
    </footer>
  );
}
