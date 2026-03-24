import React, { useState, useEffect } from 'react'
import { Key, Settings as SettingsIcon, DollarSign } from 'lucide-react'
import api from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('password')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  // Password change
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  // Subscription pricing
  const [pricingForm, setPricingForm] = useState({
    'subscription.monthlyPrice': '9.99',
    'subscription.yearlyPrice': '99.99',
    'subscription.lifetimePrice': '299.99',
    'subscription.currency': 'AED'
  })

  // Free limits
  const [limitsForm, setLimitsForm] = useState({
    'limits.freeTranslations': '3',
    'limits.freeReciters': '3',
    'limits.freeMemorization': '10'
  })

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await api.get('/admin/settings')
      if (response.data?.success) {
        const settings = response.data.data
        
        if (settings.app) {
          Object.keys(settings.app).forEach(key => {
            if (key in pricingForm) {
              setPricingForm(prev => ({ ...prev, [key]: settings.app[key].value }))
            }
            if (key in limitsForm) {
              setLimitsForm(prev => ({ ...prev, [key]: settings.app[key].value }))
            }
          })
        }
      }
    } catch (error) {
      console.log('Using default settings')
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' })
      return
    }

    if (passwordForm.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Password must be at least 6 characters' })
      return
    }

    setLoading(true)
    try {
      await api.post('/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      })
      setMessage({ type: 'success', text: 'Password changed successfully!' })
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to change password' })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSettings = async (settings: Record<string, string>, name: string) => {
    setLoading(true)
    setMessage({ type: '', text: '' })
    try {
      await api.put('/admin/settings', settings)
      setMessage({ type: 'success', text: `${name} saved successfully!` })
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || `Failed to save ${name.toLowerCase()}` })
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'password', label: 'Password', icon: Key },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'limits', label: 'Free Limits', icon: SettingsIcon },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage app settings</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 overflow-x-auto">
        <nav className="-mb-px flex space-x-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setMessage({ type: '', text: '' }); }}
              className={`flex items-center gap-2 py-4 px-3 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-emerald-500 text-emerald-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {message.text}
        </div>
      )}

      {/* Password Tab */}
      {activeTab === 'password' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold">Change Password</h3>
            <p className="text-sm text-gray-500 mt-1">Update your admin password</p>
          </div>
          <form onSubmit={handleChangePassword} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                required
                minLength={6}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      )}

      {/* Pricing Tab */}
      {activeTab === 'pricing' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold">Subscription Pricing</h3>
            <p className="text-sm text-gray-500 mt-1">Set subscription prices (affects new subscriptions)</p>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select
                value={pricingForm['subscription.currency']}
                onChange={(e) => setPricingForm({ ...pricingForm, 'subscription.currency': e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              >
                <option value="AED">AED (UAE Dirham)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="EUR">EUR (Euro)</option>
                <option value="GBP">GBP (British Pound)</option>
                <option value="SAR">SAR (Saudi Riyal)</option>
                <option value="PKR">PKR (Pakistani Rupee)</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={pricingForm['subscription.monthlyPrice']}
                  onChange={(e) => setPricingForm({ ...pricingForm, 'subscription.monthlyPrice': e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Yearly Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={pricingForm['subscription.yearlyPrice']}
                  onChange={(e) => setPricingForm({ ...pricingForm, 'subscription.yearlyPrice': e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lifetime Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={pricingForm['subscription.lifetimePrice']}
                  onChange={(e) => setPricingForm({ ...pricingForm, 'subscription.lifetimePrice': e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                />
              </div>
            </div>
            <button
              onClick={() => handleSaveSettings(pricingForm, 'Pricing')}
              disabled={loading}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Pricing'}
            </button>
          </div>
        </div>
      )}

      {/* Free Limits Tab */}
      {activeTab === 'limits' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold">Free User Limits</h3>
            <p className="text-sm text-gray-500 mt-1">Configure what free users can access</p>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Free Translations</label>
              <input
                type="number"
                value={limitsForm['limits.freeTranslations']}
                onChange={(e) => setLimitsForm({ ...limitsForm, 'limits.freeTranslations': e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Total available: 11 translations (Premium gets all)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Free Reciters</label>
              <input
                type="number"
                value={limitsForm['limits.freeReciters']}
                onChange={(e) => setLimitsForm({ ...limitsForm, 'limits.freeReciters': e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Total available: 11 reciters (Premium gets all)</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Free Memorization Items</label>
              <input
                type="number"
                value={limitsForm['limits.freeMemorization']}
                onChange={(e) => setLimitsForm({ ...limitsForm, 'limits.freeMemorization': e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">Premium users get unlimited</p>
            </div>
            <button
              onClick={() => handleSaveSettings(limitsForm, 'Free Limits')}
              disabled={loading}
              className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Limits'}
            </button>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          <strong>Other Settings:</strong>
        </p>
        <ul className="text-sm text-blue-700 mt-2 space-y-1">
          <li>• <strong>Ads:</strong> Configure in <a href="/ads" className="underline">Ads</a> page</li>
          <li>• <strong>Payment Gateways:</strong> Configure in <a href="/gateways" className="underline">Payment Gateways</a> page</li>
        </ul>
      </div>
    </div>
  )
}
