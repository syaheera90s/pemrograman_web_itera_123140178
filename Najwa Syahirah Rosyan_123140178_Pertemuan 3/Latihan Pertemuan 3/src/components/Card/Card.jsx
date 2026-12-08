import PropTypes from 'prop-types';
import './Card.css';

function Card({ children, title }) {
  return (
    <div className="card-container">
      {title && <h2 className="card-title">{title}</h2>}
      <div className="card-body">{children}</div>
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
};

export default Card;
