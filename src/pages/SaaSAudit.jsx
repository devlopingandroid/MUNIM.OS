import React, { useState, useEffect } from 'react';
import { ArrowLeft, AlertTriangle, Search, User, Mail, Building, Clock, XCircle, CheckCircle, TrendingDown, Activity } from 'lucide-react';

function SaaSAuditUserWise() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- 🔥 API CONNECTION LOGIC ---
  useEffect(() => {
    const fetchAuditData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/saas/audit");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (error) {
        console.error("Error connecting to backend:", error);
        setLoading(false);
      }
    };

    fetchAuditData();
  }, []);

  const handleCancelLicenses = (userId) => {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    const zombieApps = user.apps.filter(app => app.status === 'zombie');
    const zombieAppsList = zombieApps.map(app => `• ${app.name} (₹${app.cost.toLocaleString()})`).join('\n');

    if (window.confirm(`Are you sure you want to cancel ${user.zombieApps} zombie license${user.zombieApps > 1 ? 's' : ''} for ${user.name}?\n\nThis will save ₹${user.potentialSavings.toLocaleString()}/month.\n\nZombie apps that will be cancelled:\n${zombieAppsList}`)) {
      setUsers(prevUsers => prevUsers.map(u => {
        if (u.id === userId) {
          const activeAppsOnly = u.apps.filter(app => app.status !== 'zombie');
          return {
            ...u,
            apps: activeAppsOnly,
            zombieApps: 0,
            potentialSavings: 0,
            totalCost: u.totalCost - u.potentialSavings
          };
        }
        return u;
      }));

      alert(`✅ Success!\n\n${user.zombieApps} zombie license${user.zombieApps > 1 ? 's' : ''} cancelled for ${user.name}.\n\nYou're now saving ₹${user.potentialSavings.toLocaleString()}/month!`);
    }
  };

  // --- FILTERING LOGIC ---
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' ? true :
      filterStatus === 'zombie' ? user.zombieApps > 0 :
      filterStatus === 'left' ? user.employmentStatus === 'left' :
      filterStatus === 'active' ? user.status === 'active' : true;

    return matchesSearch && matchesFilter;
  });

  // --- CALCULATIONS ---
  const totalUsers = users.length;
  const zombieUsers = users.filter(u => u.zombieApps > 0).length;
  const leftEmployees = users.filter(u => u.employmentStatus === 'left').length;
  const totalSavings = users.reduce((sum, u) => sum + u.potentialSavings, 0);

  // --- LOADING SCREEN ---
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#1a2332] to-[#0B1120] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-white mb-2">Munim.ai is Auditing Licenses...</h2>
          <p className="text-white/60">Connecting to G-Suite Logs & SSO</p>
        </div>
      </div>
    );
  }

  // --- MAIN UI ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B1120] via-[#1a332] to-[#0B1120] text-white p-8">
      {/* Header */}
      <div className="mb-8">
        <button className="flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors">
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
          SaaS Audit & Zombie Killer
        </h1>
        <p className="text-white/60">User-wise license tracking and activity monitoring</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1a2332] border border-white/10 rounded-xl p-6">
          <User className="text-blue-400 mb-4" size={32} />
          <div className="text-4xl font-bold mb-1">{totalUsers}</div>
          <div className="text-white/60">Total Users</div>
        </div>

        <div className="bg-[#1a2332] border border-white/10 rounded-xl p-6">
          <AlertTriangle className="text-yellow-400 mb-4" size={32} />
          <div className="text-4xl font-bold mb-1">{zombieUsers}</div>
          <div className="text-white/60">Users with Zombies</div>
        </div>

        <div className="bg-[#1a2332] border border-white/10 rounded-xl p-6">
          <XCircle className="text-red-400 mb-4" size={32} />
          <div className="text-4xl font-bold mb-1">{leftEmployees}</div>
          <div className="text-white/60">Left Employees</div>
        </div>

        <div className="bg-[#1a2332] border border-white/10 rounded-xl p-6">
          <TrendingDown className="text-green-400 mb-4" size={32} />
          <div className="text-4xl font-bold mb-1">₹{totalSavings.toLocaleString()}</div>
          <div className="text-white/60">Potential Savings</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-[#1a2332] border border-white/10 rounded-xl p-6 mb-8">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
          <input
            type="text"
            placeholder="Search by name, email, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0a1628] border border-white/10 rounded-lg pl-12 pr-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50"
          />
        </div>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${filterStatus === 'all' ? 'bg-[#4A9EFF] text-white' : 'bg-[#0a1628] text-white/60 hover:bg-[#1e3a5f]/50 border border-white/10'}`}>
            All Users
          </button>

          <button
            onClick={() => setFilterStatus('zombie')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${filterStatus === 'zombie' ? 'bg-[#4A9EFF] text-white' : 'bg-[#0a1628] text-white/60 hover:bg-[#1e3a5f]/50 border border-white/10'}`}>
            Has Zombies
          </button>

          <button
            onClick={() => setFilterStatus('left')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${filterStatus === 'left' ? 'bg-[#4A9EFF] text-white' : 'bg-[#0a1628] text-white/60 hover:bg-[#1e3a5f]/50 border border-white/10'}`}>
            Left Company
          </button>
        </div>
      </div>

      {/* User Cards */}
      <div className="space-y-6">
        {filteredUsers.map(user => (
          <div key={user.id} className="bg-[#1a2332] border border-white/10 rounded-xl p-6 hover:border-blue-500/30 transition-all">
            {/* User Header */}
            <div className="flex items-start justify-between mb-6 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{user.name}</h3>
                    {user.employmentStatus === 'left' && (
                      <span className="px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full border border-red-500/30">
                        LEFT COMPANY
                      </span>
                    )}
                    {user.zombieApps > 0 && user.employmentStatus !== 'left' && (
                      <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full border border-yellow-500/30">
                        {user.zombieApps} ZOMBIE{user.zombieApps > 1 ? 'S' : ''}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-white/60">
                    <div className="flex items-center gap-2">
                      <Mail size={16} />
                      {user.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building size={16} />
                      {user.department}
                    </div>
                  </div>

                  {user.leftDate && (
                    <div className="flex items-center gap-2 text-sm text-red-400 mt-2">
                      <Clock size={16} />
                      Left on: {user.leftDate}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm text-white/60 mb-1">Monthly Cost</div>
                <div className="text-3xl font-bold">₹{user.totalCost.toLocaleString()}</div>
                {user.potentialSavings > 0 && (
                  <div className="text-sm text-green-400 font-medium mt-1">
                    Can save ₹{user.potentialSavings.toLocaleString()}
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-[#0a1628] rounded-lg p-4 text-center">
                <div className="text-sm text-white/60 mb-1">Total Apps</div>
                <div className="text-2xl font-bold">{user.totalApps}</div>
              </div>
              <div className="bg-[#0a1628] rounded-lg p-4 text-center">
                <div className="text-sm text-white/60 mb-1">Zombie Licenses</div>
                <div className="text-2xl font-bold text-yellow-400">{user.zombieApps}</div>
              </div>
              <div className="bg-[#0a1628] rounded-lg p-4 text-center">
                <div className="text-sm text-white/60 mb-1">Active Apps</div>
                <div className="text-2xl font-bold text-green-400">{user.totalApps - user.zombieApps}</div>
              </div>
            </div>

            {/* App Details Table */}
            <div>
              <h4 className="font-semibold mb-4 flex items-center gap-2">
                <Activity size={20} />
                Application Usage History
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-4 text-sm font-medium text-white/60">Application</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-white/60">Last Login</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-white/60">Days Inactive</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-white/60">Frequency</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-white/60">Status</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-white/60">Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {user.apps.map((app, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                        <td className="py-3 px-4 font-medium">{app.name}</td>
                        <td className="py-3 px-4 text-white/60">{app.lastLogin}</td>
                        <td className={`py-3 px-4 font-medium ${app.daysInactive > 30 ? 'text-red-400' : 'text-green-400'}`}>
                          {app.daysInactive} days
                        </td>
                        <td className="py-3 px-4 text-white/60">{app.loginFrequency}</td>
                        <td className="py-3 px-4">
                          {app.status === 'zombie' ? (
                            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full border border-yellow-500/30">
                              ZOMBIE
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">
                              ACTIVE
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right font-medium">₹{app.cost.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {user.zombieApps > 0 && (
              <button
                onClick={() => handleCancelLicenses(user.id)}
                className="w-full mt-6 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-green-500/30"
              >
                Cancel {user.zombieApps} Zombie License{user.zombieApps > 1 ? 's' : ''} - Save ₹{user.potentialSavings.toLocaleString()}/month
              </button>
            )}
          </div>
        ))}

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-white/40 mb-2">No users found</div>
            <div className="text-white/60 text-sm">Try adjusting your search or filters</div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SaaSAuditUserWise;