import './UserCard.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <img className="user-card__image" src={user.image} alt={user.firstName} />
      <div className="user-card__info">
        <h3 className="user-card__name">{user.firstName} {user.lastName}</h3>
        <p className="user-card__age">Age: {user.age}</p>
        <p className="user-card__email">Email: {user.email}</p>
        <p className="user-card__phone">Phone: {user.phone}</p>
        <p className="user-card__company">Company: {user.company?.name}</p>
      </div>
    </div>
  );
};

export default UserCard;