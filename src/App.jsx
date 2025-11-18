import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import MyLogin from "./components/authentification/login";
import MyHome from './components/home';
import Formulaire from './components/authentification/forme';
import {ThemeProvider} from './components/context/ThemeContext';
//import HTMLToReactConverter from './components/Testaa/Testaa';
const App = () => {
  return (
    <ThemeProvider>
    <Router>
      <Routes>
       
        <Route path="/" element={<MyLogin />} />
        <Route path="/formulaire" element={<Formulaire />} />
        <Route path="/index" element={<MyHome />} /> 
       
      </Routes>
    </Router>
    </ThemeProvider>
  );
};

export default App;
