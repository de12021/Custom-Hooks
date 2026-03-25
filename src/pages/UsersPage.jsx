import { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import UserCard from '../components/UserCard/UserCard';
import useDebounce from '../hooks/useDebounce';

const UsersPage = () => {
  const { users, loading, error } = useContext(UserContext);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const filteredUsers = users.filter((u) =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!users.length) return <p>Empty state: No users</p>;

  return (
    <div className="users-page">
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="users-page__search"
      />
      {filteredUsers.length === 0 ? (
        <p>Empty state: No matching users</p>
      ) : (
        filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
      )}
    </div>
  );
};

export default UsersPage;