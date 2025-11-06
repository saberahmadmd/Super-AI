import { BsThreeDots } from 'react-icons/bs';
import './UserDetails.css';


const UserDetails = ({ user, toggleProfileModal }) => (
  <section>
    <div className="user-details-container">
      <div className="user-avatar">{user.name[0]}</div>
      <div className="user-info">
        <p className="user-name">{user.name} Doe</p>
        <p className="user-email">{user.email}</p>
      </div>
      <button onClick={toggleProfileModal}><BsThreeDots size={20} className="user-options-icon" /></button>
    </div>
  </section >
);

export default UserDetails;
