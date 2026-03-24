import React, { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Ban,
  CheckCircle,
  XCircle,
  Crown,
  Download,
  UserPlus,
  Eye
} from 'lucide-react'
import api from '../lib/api'
import toast from 'react-hot-toast'

interface User {
  id: string
  email: string
  fullName: string
  role: string
  isPremium: boolean
  subscriptionPlan?: string
  createdAt: string
  lastLoginAt?: string
  country?: string
  totalSpent: number
  status: 'active' | 'suspended' | 'deleted'
}

const mockUsers: User[] = [
  { id: '1', email: 'ahmed.khan@email.com', fullName: 'Ahmed Khan', role: 'user', isPremium: true, subscriptionPlan: 'lifetime', createdAt: '2025-12-15', lastLoginAt: '2026-03-20', country: 'UAE', totalSpent: 299.99, status: 'active' },
  { id: '2', email: 'fatima.ali@email.com', fullName: 'Fatima Ali', role: 'user', isPremium: true, subscriptionPlan: 'yearly', createdAt: '2026-01-20', lastLoginAt: '2026-03-19', country: 'Saudi Arabia', totalSpent: 99.99, status: 'active' },
  { id: '3', email: 'omar.hassan@email.com', fullName: 'Omar Hassan', role: 'user', isPremium: false, createdAt: '2026-02-10', lastLoginAt: '2026-03-18', country: 'Pakistan', totalSpent: 0, status: 'active' },
  { id: '4', email: 'aisha.malik@email.com', fullName: 'Aisha Malik', role: 'user', isPremium: true, subscriptionPlan: 'monthly', createdAt: '2026-03-01', lastLoginAt: '2026-03-20', country: 'UAE', totalSpent: 9.99, status: 'active' },
  { id: '5', email: 'yusuf.ibrahim@email.com', fullName: 'Yusuf Ibrahim', role: 'user', isPremium: true, subscriptionPlan: 'yearly', createdAt: '2026-01-05', lastLoginAt: '2026-03-17', country: 'Egypt', totalSpent: 99.99, status: 'active' },
  { id: '6', email: 'sara.ahmed@email.com', fullName: 'Sara Ahmed', role: 'user', isPremium: false, createdAt: '2026-02-28', lastLoginAt: '2026-03-15', country: 'Jordan', totalSpent: 0, status: 'suspended' },
  { id: '7', email: 'khalid.mohammed@email.com', fullName: 'Khalid Mohammed', role: 'user', isPremium: true, subscriptionPlan: 'lifetime', createdAt: '2025-11-20', lastLoginAt: '2026-03-20', country: 'Qatar', totalSpent: 299.99, status: 'active' },
  { id: '8', email: 'maryam.hassan@email.com', fullName: 'Maryam Hassan', role: 'user', isPremium: false, createdAt: '2026-03-10', lastLoginAt: '2026-03-19', country: 'UAE', totalSpent: 0, status: 'active' },
]

export default function Users() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.fullName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = filterRole === 'all' || 
                       (filterRole === 'premium' && user.isPremium) ||
                       (filterRole === 'free' && !user.isPremium)
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const stats = {
    total: users.length,
    premium: users.filter(u => u.isPremium).length,
    free: users.filter(u => !u.isPremium).length,
    active: users.filter(u => u.status === 'active').length
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="text-gray-500 mt-1">Manage your app users and subscriptions</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn btn-secondary">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="btn btn-primary">
            <UserPlus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Total Users</p>
          <p className="text-2xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Premium Users</p>
          <p className="text-2xl font-bold text-purple-600">{stats.premium}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Free Users</p>
          <p className="text-2xl font-bold text-gray-600">{stats.free}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-sm text-gray-500">Active Today</p>
          <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="card-body">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-10"
              />
            </div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="input w-full md:w-48"
            >
              <option value="all">All Users</option>
              <option value="premium">Premium Only</option>
              <option value="free">Free Only</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input w-full md:w-48"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Status</th>
                <th>Subscription</th>
                <th>Country</th>
                <th>Total Spent</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        {user.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.fullName}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-danger'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    {user.isPremium ? (
                      <div className="flex items-center gap-2">
                        <Crown className="w-4 h-4 text-amber-500" />
                        <span className="badge badge-premium">{user.subscriptionPlan}</span>
                      </div>
                    ) : (
                      <span className="badge badge-info">Free</span>
                    )}
                  </td>
                  <td className="text-gray-500">{user.country || '-'}</td>
                  <td className="font-medium">{user.totalSpent > 0 ? `${user.totalSpent} AED` : '-'}</td>
                  <td className="text-gray-500 text-sm">{user.lastLoginAt || '-'}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setSelectedUser(user)}
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700">
                        <Mail className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-red-600">
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="modal-overlay" onClick={() => setSelectedUser(null)} />
          <div className="modal-content max-w-2xl">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">User Details</h2>
                <button onClick={() => setSelectedUser(null)} className="p-1 hover:bg-gray-100 rounded">
                  <XCircle className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-2xl font-bold text-emerald-600">
                  {selectedUser.fullName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{selectedUser.fullName}</h3>
                  <p className="text-gray-500">{selectedUser.email}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium">{selectedUser.status}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Subscription</p>
                  <p className="font-medium">{selectedUser.subscriptionPlan || 'Free'}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Country</p>
                  <p className="font-medium">{selectedUser.country || 'Not set'}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Total Spent</p>
                  <p className="font-medium">{selectedUser.totalSpent} AED</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Joined</p>
                  <p className="font-medium">{selectedUser.createdAt}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500">Last Login</p>
                  <p className="font-medium">{selectedUser.lastLoginAt || 'Never'}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
              <button onClick={() => setSelectedUser(null)} className="btn btn-secondary">Close</button>
              <button className="btn btn-primary">Edit User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
