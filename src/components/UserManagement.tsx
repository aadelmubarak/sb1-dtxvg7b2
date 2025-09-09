import React, { useState } from 'react';
import { Users, Plus, Edit, Trash2, Shield, Mail, Phone, UserCheck } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'engineer' | 'safety_officer';
  status: 'active' | 'inactive';
  lastLogin: string;
  avatar: string;
  permissions: string[];
}

const UserManagement: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [showAddUser, setShowAddUser] = useState(false);

  const users: User[] = [
    {
      id: 'U001',
      name: 'John Mitchell',
      email: 'john.mitchell@mine.com',
      phone: '+1-555-0123',
      role: 'admin',
      status: 'active',
      lastLogin: '2 hours ago',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      permissions: ['all_access', 'user_management', 'system_config']
    },
    {
      id: 'U002',
      name: 'Sarah Chen',
      email: 'sarah.chen@mine.com',
      phone: '+1-555-0124',
      role: 'manager',
      status: 'active',
      lastLogin: '1 hour ago',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      permissions: ['view_all_zones', 'manage_alerts', 'generate_reports']
    },
    {
      id: 'U003',
      name: 'Mike Rodriguez',
      email: 'mike.rodriguez@mine.com',
      phone: '+1-555-0125',
      role: 'engineer',
      status: 'active',
      lastLogin: '30 minutes ago',
      avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      permissions: ['view_monitoring', 'manage_sensors', 'technical_analysis']
    },
    {
      id: 'U004',
      name: 'Emma Thompson',
      email: 'emma.thompson@mine.com',
      phone: '+1-555-0126',
      role: 'safety_officer',
      status: 'active',
      lastLogin: '15 minutes ago',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      permissions: ['safety_protocols', 'emergency_response', 'incident_management']
    },
    {
      id: 'U005',
      name: 'David Park',
      email: 'david.park@mine.com',
      phone: '+1-555-0127',
      role: 'engineer',
      status: 'inactive',
      lastLogin: '3 days ago',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      permissions: ['view_monitoring', 'technical_analysis']
    }
  ];

  const roleColors = {
    admin: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
    manager: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
    engineer: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
    safety_officer: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'
  };

  const roleLabels = {
    admin: 'Administrator',
    manager: 'Mine Manager',
    engineer: 'Engineer',
    safety_officer: 'Safety Officer'
  };

  const filteredUsers = users.filter(user => 
    selectedRole === 'all' || user.role === selectedRole
  );

  const roleStats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    admins: users.filter(u => u.role === 'admin').length,
    managers: users.filter(u => u.role === 'manager').length
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">User Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage system users and permissions</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">All Roles</option>
            <option value="admin">Administrators</option>
            <option value="manager">Managers</option>
            <option value="engineer">Engineers</option>
            <option value="safety_officer">Safety Officers</option>
          </select>
          
          <button
            onClick={() => setShowAddUser(true)}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      {/* User Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">{roleStats.total}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <UserCheck className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Users</div>
              <div className="text-xl font-bold text-green-600">{roleStats.active}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
              <Shield className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Administrators</div>
              <div className="text-xl font-bold text-red-600">{roleStats.admins}</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Users className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Managers</div>
              <div className="text-xl font-bold text-orange-600">{roleStats.managers}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">System Users</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="h-10 w-10 rounded-full"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          ID: {user.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                      {roleLabels[user.role]}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="flex items-center space-x-2 mb-1">
                      <Mail className="h-3 w-3 text-gray-400" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-3 w-3 text-gray-400" />
                      <span>{user.phone}</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active'
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                        : 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200'
                    }`}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {user.lastLogin}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Permissions Overview */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Role Permissions</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">Administrator</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Full system access</li>
              <li>• User management</li>
              <li>• System configuration</li>
              <li>• All reporting features</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Mine Manager</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• View all zones</li>
              <li>• Manage alerts</li>
              <li>• Generate reports</li>
              <li>• Emergency protocols</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Engineer</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• View monitoring data</li>
              <li>• Manage sensors</li>
              <li>• Technical analysis</li>
              <li>• Equipment maintenance</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
            <h4 className="font-medium text-orange-800 dark:text-orange-200 mb-2">Safety Officer</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Safety protocols</li>
              <li>• Emergency response</li>
              <li>• Incident management</li>
              <li>• Compliance reporting</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;