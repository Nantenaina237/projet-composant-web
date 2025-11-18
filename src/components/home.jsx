import Formulaire from "./authentification/forme";
import MyFooter from "./footer/footer";
import Nav from "./section/navbar/nav"; 
import Principale from "./section/principale";
//import { ThemeProvider } from './context/ThemeContext';
function MyHome() {
    return (
        <div className="min-h-screen bg-white text-gray-800 font-sans">
          <div className="sticky top-0 z-30 ml-80">
            <Nav/>
            </div>
            <Principale/> 
           <MyFooter/>
           
        </div>
    );
}
export default MyHome;
