import React from 'react';
import ModeDependentContent from './ModeDependentContent';

const ExamplePage: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">IoT Automation Platform</h1>
      
      <ModeDependentContent>
        {{
          friendly: (
            <div className="bg-blue-100 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Friendly Mode</h2>
              <p className="mb-4">Welcome to the friendly interface! Here you can:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Easily monitor your IoT devices</li>
                <li>Create simple automations with a few clicks</li>
                <li>View device status at a glance</li>
                <li>Get helpful tips and suggestions</li>
              </ul>
            </div>
          ),
          advanced: (
            <div className="bg-indigo-100 p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Advanced Mode</h2>
              <p className="mb-4">Welcome to the advanced interface! Here you can:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access detailed device configurations</li>
                <li>Create complex automation workflows</li>
                <li>Set up custom triggers and conditions</li>
                <li>Configure advanced security settings</li>
                <li>Access API endpoints and documentation</li>
                <li>Set up custom integrations</li>
              </ul>
              <div className="mt-4 p-4 bg-white rounded-lg">
                <h3 className="font-semibold mb-2">Advanced Settings</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span>Debug Mode</span>
                    <button className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                      Enable
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>API Access</span>
                    <button className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                      Configure
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Custom Scripts</span>
                    <button className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ),
        }}
      </ModeDependentContent>
    </div>
  );
};

export default ExamplePage; 