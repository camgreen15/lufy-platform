import React, { useState } from 'react';
import './LufyAdminDashboard.css';

// Header Component
const AdminHeader = () => {
  return (
    <div id="header" className="admin-header glassmorphism fixed top-0 left-0 right-0 z-50 px-5 py-4 flex justify-between items-center">
      <div className="flex items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
          Lufy
        </div>
        <span className="ml-4 text-sm text-gray-400">Super Admin</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="text-white font-medium px-4 py-2 rounded-full glassmorphism hover:bg-white hover:bg-opacity-10 transition duration-300 flex items-center space-x-2">
          <i className="fa-solid fa-eye text-sm"></i>
          <span>Preview</span>
        </button>
        <button className="text-white font-medium px-4 py-2 rounded-full glassmorphism hover:bg-white hover:bg-opacity-10 transition duration-300 flex items-center space-x-2">
          <i className="fa-solid fa-user text-sm"></i>
          <span>Admin</span>
        </button>
      </div>
    </div>
  );
};

// Welcome Section Component
const WelcomeSection = () => {
  return (
    <section id="welcome-section" className="mb-8">
      <div className="glassmorphism rounded-3xl p-8 backdrop-blur-xl border border-white border-opacity-10 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Manage <span className="text-neon-blue neon-glow">SuperDesigner</span> Homepage
            </h1>
            <p className="text-gray-300">Control content, sections, and WebGL background settings</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="glassmorphism rounded-xl p-4 text-center border border-white border-opacity-10">
              <div className="text-2xl font-bold text-neon-blue">v2.1.3</div>
              <div className="text-xs text-gray-400">Current Version</div>
            </div>
            <div className="glassmorphism rounded-xl p-4 text-center border border-white border-opacity-10">
              <div className="text-2xl font-bold text-neon-purple">2h ago</div>
              <div className="text-xs text-gray-400">Last Updated</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Quick Actions Component
const QuickActions = () => {
  return (
    <section id="quick-actions" className="mb-8">
      <div className="grid md:grid-cols-2 gap-6">
        <button id="edit-content-btn" className="glassmorphism rounded-2xl p-6 backdrop-blur-xl border border-white border-opacity-10 shadow-xl hover:border-neon-blue hover:border-opacity-30 transition duration-300 text-left">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-edit text-xl text-white"></i>
            </div>
            <i className="fa-solid fa-arrow-right text-gray-400"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">Edit Homepage Content</h3>
          <p className="text-gray-300">Modify hero text, sections, and layout</p>
        </button>

        <button id="webgl-settings-btn" className="glassmorphism rounded-2xl p-6 backdrop-blur-xl border border-white border-opacity-10 shadow-xl hover:border-neon-purple hover:border-opacity-30 transition duration-300 text-left">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-neon-purple to-neon-blue rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-palette text-xl text-white"></i>
            </div>
            <i className="fa-solid fa-arrow-right text-gray-400"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">WebGL Background</h3>
          <p className="text-gray-300">Configure fluid simulation settings</p>
        </button>
      </div>
    </section>
  );
};

// Hero Editor Component
const HeroEditor = () => {
  const [heroData, setHeroData] = useState({
    mainTitle: 'Your Music Empire Starts Here',
    highlightWord: 'Starts Here',
    subtitle: 'The all-in-one platform where artists and producers build their branded digital presence, sell music & merch, and connect with fans—all under one roof'
  });

  return (
    <div id="hero-editor" className="mb-8">
      <h3 className="text-lg font-semibold mb-4 text-neon-blue">Hero Section</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Main Title</label>
          <input 
            type="text" 
            value={heroData.mainTitle}
            onChange={(e) => setHeroData({...heroData, mainTitle: e.target.value})}
            className="w-full bg-darker-blue border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Neon Highlight Word</label>
          <select 
            value={heroData.highlightWord}
            onChange={(e) => setHeroData({...heroData, highlightWord: e.target.value})}
            className="w-full bg-darker-blue border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none"
          >
            <option>Starts Here</option>
            <option>Music Empire</option>
            <option>Your Music</option>
          </select>
        </div>
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium mb-2">Subtitle</label>
        <textarea 
          rows={3}
          value={heroData.subtitle}
          onChange={(e) => setHeroData({...heroData, subtitle: e.target.value})}
          className="w-full bg-darker-blue border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue focus:outline-none"
        />
      </div>
    </div>
  );
};

// Section Manager Component
const SectionManager = () => {
  const [sections, setSections] = useState([
    { id: 1, name: 'Social Proof', description: 'Community and trust section', enabled: true },
    { id: 2, name: 'Features', description: 'Platform features showcase', enabled: true },
    { id: 3, name: 'Pricing', description: 'Plans and pricing table', enabled: false }
  ]);

  const toggleSection = (id: number) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, enabled: !section.enabled } : section
    ));
  };

  return (
    <div id="section-manager" className="mb-8">
      <h3 className="text-lg font-semibold mb-4 text-neon-purple">Section Management</h3>
      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section.id} className="glassmorphism rounded-xl p-4 border border-white border-opacity-10 flex items-center justify-between">
            <div className="flex items-center">
              <div className="drag-handle mr-4 text-gray-400 cursor-grab">
                <i className="fa-solid fa-grip-vertical"></i>
              </div>
              <div>
                <h4 className="font-medium">{section.name}</h4>
                <p className="text-sm text-gray-400">{section.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={section.enabled}
                  onChange={() => toggleSection(section.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-blue"></div>
              </label>
              <button className="text-gray-400 hover:text-white">
                <i className="fa-solid fa-edit"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Content Editor Panel Component
const ContentEditorPanel = () => {
  return (
    <section id="content-editor" className="mb-8">
      <div className="glassmorphism rounded-3xl p-8 backdrop-blur-xl border border-white border-opacity-10 shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <i className="fa-solid fa-edit text-neon-blue mr-3"></i>
          Homepage Content Editor
        </h2>
        <HeroEditor />
        <SectionManager />
      </div>
    </section>
  );
};

// WebGL Controls Component
const WebGLControls = () => {
  const [settings, setSettings] = useState({
    fluidEnabled: true,
    animationIntensity: 75,
    mouseSensitivity: 60,
    colorScheme: 'cyan-purple',
    mobileTouch: true
  });

  return (
    <section id="webgl-controls" className="mb-8">
      <div className="glassmorphism rounded-3xl p-8 backdrop-blur-xl border border-white border-opacity-10 shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <i className="fa-solid fa-palette text-neon-purple mr-3"></i>
          WebGL Background Controls
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Animation Settings</h3>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Enable Fluid Background</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.fluidEnabled}
                      onChange={(e) => setSettings({...settings, fluidEnabled: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-purple"></div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Animation Intensity</label>
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.animationIntensity}
                    onChange={(e) => setSettings({...settings, animationIntensity: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>0%</span>
                    <span className="text-neon-purple">{settings.animationIntensity}%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mouse Sensitivity</label>
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={settings.mouseSensitivity}
                    onChange={(e) => setSettings({...settings, mouseSensitivity: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>Low</span>
                    <span className="text-neon-blue">Medium</span>
                    <span>High</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Color Scheme</h3>
            <div className="space-y-4">
              <div className={`glassmorphism rounded-xl p-4 border ${settings.colorScheme === 'cyan-purple' ? 'border-neon-blue border-opacity-30' : 'border-white border-opacity-10'} hover:border-opacity-20 cursor-pointer`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 mr-3"></div>
                    <span>Cyan/Purple (Current)</span>
                  </div>
                  <input
                    type="radio"
                    name="colorScheme"
                    checked={settings.colorScheme === 'cyan-purple'}
                    onChange={() => setSettings({...settings, colorScheme: 'cyan-purple'})}
                    className="text-neon-blue"
                  />
                </div>
              </div>

              <div className={`glassmorphism rounded-xl p-4 border ${settings.colorScheme === 'blue-indigo' ? 'border-neon-blue border-opacity-30' : 'border-white border-opacity-10'} hover:border-opacity-20 cursor-pointer`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-indigo-600 mr-3"></div>
                    <span>Blue/Indigo</span>
                  </div>
                  <input
                    type="radio"
                    name="colorScheme"
                    checked={settings.colorScheme === 'blue-indigo'}
                    onChange={() => setSettings({...settings, colorScheme: 'blue-indigo'})}
                    className="text-neon-blue"
                  />
                </div>
              </div>

              <div className={`glassmorphism rounded-xl p-4 border ${settings.colorScheme === 'green-teal' ? 'border-neon-blue border-opacity-30' : 'border-white border-opacity-10'} hover:border-opacity-20 cursor-pointer`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-teal-600 mr-3"></div>
                    <span>Green/Teal</span>
                  </div>
                  <input
                    type="radio"
                    name="colorScheme"
                    checked={settings.colorScheme === 'green-teal'}
                    onChange={() => setSettings({...settings, colorScheme: 'green-teal'})}
                    className="text-neon-blue"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Mobile Touch Response</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.mobileTouch}
                    onChange={(e) => setSettings({...settings, mobileTouch: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-blue"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Save Actions Component
const SaveActions = () => {
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveDraft = () => {
    console.log('Saving draft...');
  };

  const handlePublish = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSaving(false);
    console.log('Changes published!');
  };

  return (
    <section id="save-actions">
      <div className="glassmorphism rounded-2xl p-6 backdrop-blur-xl border border-white border-opacity-10 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h3 className="font-semibold">Ready to publish changes?</h3>
            <p className="text-sm text-gray-400">Changes will be live immediately</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSaveDraft}
              className="glassmorphism text-white font-medium py-3 px-6 rounded-full hover:bg-white hover:bg-opacity-10 transition duration-300 border border-white border-opacity-20"
            >
              Save Draft
            </button>
            <button
              onClick={handlePublish}
              disabled={isSaving}
              className="neon-button bg-neon-blue text-dark-blue font-bold py-3 px-8 rounded-full hover:bg-opacity-90 transition duration-300 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  Publishing...
                </>
              ) : (
                'Publish Changes'
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Lufy Admin Dashboard Component
const LufyAdminDashboard = () => {
  return (
    <div className="lufy-admin-dashboard bg-dark-blue text-white overflow-x-hidden font-sans">
      <AdminHeader />

      <main id="dashboard-main" className="pt-24 px-5 pb-10">
        <div className="container mx-auto max-w-7xl">
          <WelcomeSection />
          <QuickActions />
          <ContentEditorPanel />
          <WebGLControls />
          <SaveActions />
        </div>
      </main>
    </div>
  );
};

export default LufyAdminDashboard;
