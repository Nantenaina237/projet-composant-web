import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyLogin from "./components/authentification/login";
import MyHome from './components/home';
import Formulaire from './components/authentification/forme';
import AuthSuccess from './components/authentification/AuthSuccess';
import ProtectedRoute from './components/authentification/ProtectedRoute';
import { ThemeProvider } from './components/context/ThemeContext';

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MyLogin />} />
          <Route path="/login" element={<MyLogin />} />
          <Route path="/formulaire" element={<Formulaire />} />
          <Route path="/auth/success" element={<AuthSuccess />} />
          
          {/* Routes protégées */}
          <Route 
            path="/index" 
            element={
              <ProtectedRoute>
                <MyHome />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;