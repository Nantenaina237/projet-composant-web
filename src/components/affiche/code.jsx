import React from 'react';

const code = (
<div className="bg-red">
  <h1>Hello worde</h1>
</div>);

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          
          {/* Code Source Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-green-400 font-mono text-sm">{code}</pre>
            </div>
          </div>
          
          {/* Preview Section */}
          <div className="p-6">
            <div className="flex justify-center">
              {code}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;