import logo from '../../assets/color_logo_transparent.png';

const MyFooter = () => {
    return (
        <footer className="footer border-t border-gray-300 dark:border-gray-600 px-8 py-8 ml-64 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="items-center space-x-4">
                    <div className="flex items-center space-x-2 mb-5">
                        <img src={logo} alt="Logo" className="h-20"/> <br />
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sit magnam quasi perferendis quibusdam animi omnis porro corrupti magni obcaecati a.</p>
                </div>
                
                <div>
                    <h3 className="text-xl font-bold mb-4 text-primary-600 dark:text-white ">Menue</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Documentation</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Tableau</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Grid</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Composants</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Page complet</a></li>
                    </ul> 
                </div>
                
                <div>
                    <h3 className="text-xl font-bold mb-4 text-primary-600 dark:text-white ">Navigation</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Documents</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Get start</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Formulaire</a></li>
                        <li><a href="#" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Help</a></li>
                    </ul>
                </div>
            </div>
            
            <div className="mt-8 pt-4 border-t border-gray-300 dark:border-gray-600 text-center text-gray-600 dark:text-gray-400">
               <p>© 2025 Copyright: Tempus Donum </p>
            </div>
        </footer>
    );
};

export default MyFooter;