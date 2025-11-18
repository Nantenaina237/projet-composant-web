import { Home, BookOpen, Box, Users, GraduationCap, Folder, LogOut, FileText, HelpCircle, Menu, X, BarChart3, Package, Settings } from 'lucide-react';
import  { useState } from 'react';


// Sidebar Component
const SideBar2 = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const menuItems = [
        { id: 'dashboard', icon: Home, label: 'Dashboard', active: true },
        { id: 'biblioteca', icon: BookOpen, label: 'Biblioteca' },
        { id: 'produtos', icon: Box, label: 'Produtos' },
        { id: 'repositorio', icon: Folder, label: 'Repositório' },
        { id: 'afiliados', icon: Users, label: 'Afiliados' },
        { id: 'relatorios', icon: FileText, label: 'Relatórios' }
    ];

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <>
            {/* Mobile Menu Button */}
            <button onClick={toggleMobileMenu} className="lg:hidden fixed top-4 left-4 absolute z-50 bg-custom text-white p-2 rounded-lg shadow-lg">
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Mobile Overlay */}
            {mobileMenuOpen && ( <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)}/> )}

            {/* Sidebar */}
            <div className={`bg-black text-white transition-all duration-300 ease-in-out flex flex-col z-50 ${mobileMenuOpen ? 'fixed left-0 top-0 h-screen w-64' : isCollapsed ? 'w-16 hidden lg:flex'  : 'w-64 hidden lg:flex' } lg:block`} >
                {/* Logo */}
                <div className={`flex items-center justify-between ${isCollapsed ? 'h-16 px-4' : 'h-20 px-6'} border-b border-gray-800`}>
                  <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-pink-500 rounded-sm flex items-center justify-center">
                        <span className="text-white font-bold text-xs">A</span>
                      </div>
                      {!isCollapsed && (
                      <span className="font-bold text-lg">Scaleup</span>
                      )}
                  </div>
                  <button onClick={toggleSidebar} className="lg:block hidden p-1 rounded hover:bg-gray-800"> {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />} </button>
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto py-6" style={{scrollbarWidth: 'thin',scrollbarColor: '#1f2937 #000',}} >
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                    <div key={item.id} className={`px-4  ${!isCollapsed ? 'py-0' : 'py-0'}`}>
                        <button
                        onClick={() => setMobileMenuOpen(false)}className={`flex items-center w-full px-3 py-3 rounded-lg transition-colors duration-200 ${
                            item.active ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-900'
                        } ${item.highlight ? 'font-semibold' : ''}`}
                        >
                        <Icon className={`w-5 h-5 ${item.active ? 'text-white' : 'text-gray-400'}`} />
                        {!isCollapsed && (
                            <span className="ml-3">{item.label}</span>
                        )}
                        {item.notification && !isCollapsed && (
                            <span className="ml-auto bg-pink-500 text-white text-xs rounded-full px-2 py-1">
                            {item.notification}
                            </span>
                        )}
                        </button>
                    </div>
                    );
                })}
                </div>

                {/* Support & Footer */}
                <div className={`px-4 pb-6 ${isCollapsed ? 'pt-4' : 'pt-6'}`}>
                  <button onClick={() => setMobileMenuOpen(false)} className={`flex items-center w-full px-3 py-2 rounded-lg transition-colors duration-200 ${ isCollapsed ? 'justify-center' : 'justify-between'} bg-gray-900 hover:bg-gray-800`} >
                    <LogOut className="w-5 h-5 text-green-400" />
                    {!isCollapsed && <span className="ml-3 text-sm">Logout</span>}
                    {!isCollapsed && <span className="text-gray-400">›</span>}
                  </button>
                </div>
            </div>
        </>
    );
};

const SideBar3 = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    
    const sidebarItems = [
        { id: 'dashboard', icon: Home, label: 'Tableau de bord', color: 'text-blue-500' },
        { id: 'analytics', icon: BarChart3, label: 'Analytics', color: 'text-green-500' },
        { id: 'employees', icon: Users, label: 'Employés', color: 'text-purple-500' },
        { id: 'documents', icon: FileText, label: 'Documents', color: 'text-orange-500' },
        { id: 'inventory', icon: Package, label: 'Inventaire', color: 'text-red-500' },
        { id: 'settings', icon: Settings, label: 'Paramètres', color: 'text-gray-500' }
    ];

    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
                </div>
                <h1 className="text-xl font-bold text-gray-800">EntreprisePro</h1>
            </div>
            <button 
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-1 rounded-md hover:bg-gray-100"
            >
                <X className="w-5 h-5 text-gray-500" />
            </button>
            </div>

            <nav className="p-4 space-y-2">
            {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                <button
                    key={item.id}
                    onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                    activeTab === item.id 
                        ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    <Icon className={`w-5 h-5 ${activeTab === item.id ? item.color : 'text-gray-500'}`} />
                    <span className="font-medium">{item.label}</span>
                </button>
                );
            })}
            </nav>
        </div>
    );
};
const Sidebare = () => {
    const [expandedItems, setExpandedItems] = useState(() =>
        Menu.map(item => item.children.length < 0)
    );

    const affiche = (child) => {
        data.length = 0;
        data.push(child);
    }

    const toggleItem = index => {
        setExpandedItems(prev =>
        prev.map((val, i) => (i === index ? !val : val))
        );
    };

    return (
        <aside className={`w-64 min-h-screen p-6 transition-transform duration-300 bg-white shadow-lg lg:translate-x-0 ${!expandedItems ? '-translate-x-full' : 'translate-x-0'}`}>
            <nav className="space-y-4">
                {Menu.map((item, index) => (
                <div key={index}>
                        <div className="flex items-center justify-between cursor-pointer p-2 rounded hover:bg-gray-100" onClick={() => item.children.length > 0 && toggleItem(index)} aria-expanded={expandedItems[index]}>
                            <span className="font-medium">{item.name}</span>
                            {item.children.length > 0 && (
                                <svg width="16"  height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={`transform transition-transform ${ expandedItems[index] ? 'rotate-90' : ''}`}>
                                    <path strokeLinecap="round" strokeLinejoin="round"strokeWidth="2"d="M9 5l7 7-7 7"/>
                                </svg>
                            )}
                        </div>
                        {expandedItems[index] && item.children.length > 0 && (
                            <div className="ml-4 mt-2 space-y-2">
                                {item.children.map((child, childIndex) => (
                                    <p key={childIndex} className="pl-4 py-1 text-sm text-gray-700 hover:text-blue-600 cursor-pointer" onClick={()=> affiche(child)}>{child} </p>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </nav>
        </aside>
    );
};

export { SideBar2, SideBar3, Sidebare };

