import Icon from './Icon';

export default function PageHeading({ title, description, icon = 'calendar', children }) {
  return (
    <div className="page-heading">
      <div><div className="page-eyebrow"><Icon name={icon} size={14} /> YOUR WORKSPACE</div><h1>{title}</h1><p>{description}</p></div>
      {children && <div className="page-heading-actions">{children}</div>}
    </div>
  );
}
