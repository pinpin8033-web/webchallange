import './Card.scss';
export const Card = ({ icon, title, description }: { icon: string, title: string, description: string }) => (
  <article className="card"><div className="card__icon" aria-hidden="true">{icon}</div><h3 className="card__title">{title}</h3><p className="card__desc">{description}</p></article>
);
