import { createContext, useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const { data, loading, error } = useFetch('https://dummyjson.com/users');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (data && data.users) setUsers(data.users);
  }, [data]);

  return (
    <UserContext.Provider value={{ users, loading, error }}>
      {children}
    </UserContext.Provider>
  );
};