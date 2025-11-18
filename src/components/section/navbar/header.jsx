import { useState, useEffect } from 'react';
import {Bell, Search, Menu, ChevronDown, Clock, Mail} from 'lucide-react';


// Header 1 Component - Simple with page title and search
function Header1() {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="text-white py-3 px-5" style={{backgroundColor:"#022746"}}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold">Page /Dasborde</h1>
          <div className="relative flex-1" >
            <input
              type="text"
              placeholder="Recherche ici les element"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{backgroundColor:'#0b3d67ff'}}
              className="pl-10 pr-4 py-2 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 w-96"
            />
            <Search className="absolute left-3 top-2.5 text-blue-300 w-5 h-5" />
          </div>
        </div>
        
        <div className="flex items-center space-x-10">
          <button className="p-3 rounded-full" style={{backgroundColor:'#0b3d67ff'}}>
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              AG
            </div>
            <div className="text-right">
              <p className="font-semibold">Addie Gomes</p>
              <p className="text-sm text-blue-300">Boyd Zimmerman</p>
            </div>
            <ChevronDown className="ml-2 w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Header 2 Component - With time, language selector, and user profile
function Header2() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Format time as HH:MM:SS PM (GMT+3)
  const formatTime = (date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    return `${formattedHours}:${minutes}:${seconds} ${ampm} (GMT+3)`;
  };
  
  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
  ];
  
  const currentLanguage = languages.find(lang => lang.code === selectedLanguage);
  
  return (
    <div className="text-white py-3 px-5" style={{backgroundColor:"#022746"}}>
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Searche here ....."
            style={{backgroundColor:'#0b3d67ff'}}
            className="w-full pl-10 pr-4 py-2 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 text-blue-300 w-5 h-5" />
        </div>
        
        <div className="flex items-center space-x-10 ml-30">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span className="font-medium">{formatTime(currentTime)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xl">{currentLanguage.flag}</span>
            <select
              value={selectedLanguage}
              style={{backgroundColor:'#022746'}}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="text-white  py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          
          <button className="p-3 bg-blue-800 rounded-full hover:bg-blue-700 transition-colors" style={{backgroundColor:'#0b3d67ff'}} >
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              LT
            </div>
            <ChevronDown className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
}


// Header 3 Component - With email, notifications, and user profile
function Header3() {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <div className="text-white py-3 px-5" style={{backgroundColor:"#022746"}}>
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Searche here ....."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{backgroundColor:'#0b3d67ff'}}
            className="w-full pl-10 pr-4 py-2 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 text-blue-300 w-5 h-5" />
        </div>
        
        <div className="flex items-center space-x-10">
          <button className="p-3  rounded-full hover:bg-blue-700 transition-colors" style={{backgroundColor:'#0b3d67ff'}}>
            <Mail className="w-5 h-5" />
          </button>
          
          <button className="p-3 rounded-full hover:bg-blue-700 transition-colors" style={{backgroundColor:'#0b3d67ff'}}>
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              LT
            </div>
            <div className="text-right">
              <p className="font-semibold">Laurice Theriault</p>
              <p className="text-sm text-blue-300">George Herrmann</p>
            </div>
            <ChevronDown className="ml-2 w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

export {Header1, Header2, Header3};