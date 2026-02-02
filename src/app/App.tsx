import { RoleSelector } from '@/app/components/RoleSelector';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl mb-6">Access Control Form</h1>
        
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium">User Email</label>
            <input 
              type="email" 
              placeholder="user@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
          
          <div className="mb-4">
            <label className="block mb-2 text-sm font-medium">Role</label>
            <RoleSelector />
          </div>
          
          <button className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Grant Access
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;