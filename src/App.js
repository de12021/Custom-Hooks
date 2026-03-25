import { UserProvider } from './context/UserContext';
import UsersPage from './pages/UsersPage';

const App = () => (
  <UserProvider>
    <UsersPage />
  </UserProvider>
);

export default App;