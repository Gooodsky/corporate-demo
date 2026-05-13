import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {submitted && (
        <div className="form-success">
          ✓ 提交成功！我们会尽快与您联系。
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">您的姓名</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="请输入您的姓名"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">联系电话</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="请输入您的电话"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">需求描述</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder="请简单描述您的装修需求..."
          required
        />
      </div>

      <button type="submit" className="btn-primary form-btn">提交咨询</button>
    </form>
  );
}
