import './ServiceCard.css';

const iconMap = {
  fullhouse: '🏠',
  renovation: '🔨',
  commercial: '🏢',
  soft: '🛋️',
  kitchen: '🍳',
  partial: '🪚',
};

export default function ServiceCard({ icon, title, description }) {
  return (
    <div className="service-card">
      <div className="service-card-icon">{iconMap[icon] || '✨'}</div>
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>
    </div>
  );
}
