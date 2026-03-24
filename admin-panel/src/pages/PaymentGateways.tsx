import React, { useState, useEffect } from 'react'
import { 
  Wallet, 
  CreditCard, 
  Bitcoin, 
  DollarSign,
  Check,
  X,
  Settings,
  Eye,
  EyeOff,
  Copy,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Save
} from 'lucide-react'
import api from '../lib/api'
import toast from 'react-hot-toast'

interface CryptoNetwork {
  name: string
  walletAddress: string
  enabled: boolean
}

interface Gateway {
  id: string
  name: string
  type: 'paypal' | 'stripe' | 'crypto' | 'bank' | 'mamopay'
  enabled: boolean
  configured: boolean
  testMode: boolean
  credentials: {
    clientId?: string
    secret?: string
    apiKey?: string
    webhookSecret?: string
    walletAddress?: string
    sandboxMode?: boolean
    networks?: {
      bnb?: CryptoNetwork
      solana?: CryptoNetwork
      eth?: CryptoNetwork
      tron?: CryptoNetwork
    }
  }
  fees: {
    percentage: number
    fixed: number
  }
  stats: {
    totalTransactions: number
    totalVolume: number
    successRate: number
  }
}

export default function PaymentGateways() {
  const [gateways, setGateways] = useState<Gateway[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({})

  useEffect(() => {
    loadGateways()
  }, [])

  const loadGateways = async () => {
    try {
      const response = await api.get('/gateways')
      if (response.data?.success && response.data.data?.gateways) {
        setGateways(response.data.data.gateways)
      }
    } catch (error) {
      console.log('Using default gateways')
      // Set defaults
      setGateways([
        {
          id: 'paypal',
          name: 'PayPal',
          type: 'paypal',
          enabled: true,
          configured: false,
          testMode: true,
          credentials: { clientId: '', secret: '' },
          fees: { percentage: 2.9, fixed: 0.30 },
          stats: { totalTransactions: 0, totalVolume: 0, successRate: 0 }
        },
        {
          id: 'stripe',
          name: 'Credit/Debit Card',
          type: 'stripe',
          enabled: true,
          configured: false,
          testMode: true,
          credentials: { apiKey: '', webhookSecret: '' },
          fees: { percentage: 2.9, fixed: 0.30 },
          stats: { totalTransactions: 0, totalVolume: 0, successRate: 0 }
        },
        {
          id: 'mamopay',
          name: 'Mamo Pay (UAE)',
          type: 'mamopay',
          enabled: false,
          configured: false,
          testMode: true,
          credentials: { apiKey: '', webhookSecret: '', sandboxMode: true },
          fees: { percentage: 2.5, fixed: 0 },
          stats: { totalTransactions: 0, totalVolume: 0, successRate: 0 }
        },
        {
          id: 'crypto',
          name: 'Cryptocurrency (USDT)',
          type: 'crypto',
          enabled: false,
          configured: false,
          testMode: false,
          credentials: { 
            networks: {
              bnb: { name: 'BNB Smart Chain (BEP20)', walletAddress: '', enabled: true },
              solana: { name: 'Solana Network', walletAddress: '', enabled: true },
              eth: { name: 'Ethereum (ERC20)', walletAddress: '', enabled: false },
              tron: { name: 'Tron (TRC20)', walletAddress: '', enabled: false }
            }
          },
          fees: { percentage: 1, fixed: 0 },
          stats: { totalTransactions: 0, totalVolume: 0, successRate: 0 }
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const toggleSecret = (gatewayId: string) => {
    setShowSecrets(prev => ({ ...prev, [gatewayId]: !prev[gatewayId] }))
  }

  const handleSaveGateway = async (gatewayId: string) => {
    setSaving(gatewayId)
    try {
      const gateway = gateways.find(g => g.id === gatewayId)
      await api.post('/gateways/configure', {
        ...gateway,
        configured: true
      })
      toast.success('Gateway configuration saved!')
      
      // Update local state
      setGateways(prev => prev.map(g => 
        g.id === gatewayId ? { ...g, configured: true } : g
      ))
    } catch (error) {
      toast.error('Failed to save configuration')
    } finally {
      setSaving(null)
    }
  }

  const toggleGateway = async (gatewayId: string, enabled: boolean) => {
    try {
      await api.patch(`/gateways/${gatewayId}/toggle`, { enabled })
      setGateways(prev => prev.map(g => 
        g.id === gatewayId ? { ...g, enabled } : g
      ))
      toast.success(`Gateway ${enabled ? 'enabled' : 'disabled'}`)
    } catch (error) {
      toast.error('Failed to update gateway')
    }
  }

  const updateCredentials = (gatewayId: string, field: string, value: string | boolean) => {
    setGateways(prev => prev.map(g => 
      g.id === gatewayId ? {
        ...g,
        credentials: { ...g.credentials, [field]: value }
      } : g
    ))
  }

  const updateCryptoNetwork = (networkKey: string, field: string, value: string | boolean) => {
    setGateways(prev => prev.map(g => {
      if (g.id !== 'crypto') return g
      return {
        ...g,
        credentials: {
          ...g.credentials,
          networks: {
            ...g.credentials.networks,
            [networkKey]: {
              ...g.credentials.networks?.[networkKey as keyof typeof g.credentials.networks],
              [field]: value
            }
          }
        }
      }
    }))
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const getGatewayIcon = (type: string) => {
    switch (type) {
      case 'paypal': return <Wallet className="w-8 h-8 text-blue-600" />
      case 'stripe': return <CreditCard className="w-8 h-8 text-purple-600" />
      case 'crypto': return <Bitcoin className="w-8 h-8 text-amber-500" />
      case 'mamopay': return <Wallet className="w-8 h-8 text-emerald-600" />
      default: return <DollarSign className="w-8 h-8 text-gray-600" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Gateways</h1>
          <p className="text-gray-500 mt-1">Configure payment methods for subscription payments</p>
        </div>
      </div>

      {/* Gateway Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {gateways.map((gateway) => (
          <div key={gateway.id} className="bg-white rounded-xl shadow-sm border border-gray-100">
            {/* Gateway Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center">
                  {getGatewayIcon(gateway.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold">{gateway.name}</h3>
                    {gateway.testMode && gateway.type !== 'crypto' && gateway.type !== 'mamopay' && (
                      <span className="px-2 py-1 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">Test Mode</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    Fee: {gateway.fees.percentage}% + ${gateway.fees.fixed}
                  </p>
                </div>
                {/* Toggle */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gateway.enabled}
                    onChange={(e) => toggleGateway(gateway.id, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>

            {/* Gateway Body */}
            <div className="p-6">
              {/* Status */}
              <div className="flex items-center gap-2 mb-4">
                {gateway.configured ? (
                  <span className="flex items-center gap-1 text-sm text-emerald-600">
                    <CheckCircle className="w-4 h-4" />
                    Configured
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-sm text-amber-600">
                    <AlertCircle className="w-4 h-4" />
                    Not configured
                  </span>
                )}
              </div>

              {/* PayPal Configuration */}
              {gateway.type === 'paypal' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PayPal Client ID</label>
                    <input
                      type="text"
                      value={gateway.credentials.clientId || ''}
                      onChange={(e) => updateCredentials(gateway.id, 'clientId', e.target.value)}
                      placeholder="AaBbCcDdEeFfGgHhIiJj..."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">PayPal Secret</label>
                    <div className="relative">
                      <input
                        type={showSecrets[gateway.id] ? 'text' : 'password'}
                        value={gateway.credentials.secret || ''}
                        onChange={(e) => updateCredentials(gateway.id, 'secret', e.target.value)}
                        placeholder="••••••••••••••••"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => toggleSecret(gateway.id)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showSecrets[gateway.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id={`test-${gateway.id}`} 
                      checked={gateway.testMode} 
                      onChange={(e) => setGateways(prev => prev.map(g => g.id === gateway.id ? {...g, testMode: e.target.checked} : g))}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" 
                    />
                    <label htmlFor={`test-${gateway.id}`} className="text-sm text-gray-600">Enable Test Mode (Sandbox)</label>
                  </div>
                </div>
              )}

              {/* Stripe Configuration */}
              {gateway.type === 'stripe' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Stripe API Key</label>
                    <input
                      type="text"
                      value={gateway.credentials.apiKey || ''}
                      onChange={(e) => updateCredentials(gateway.id, 'apiKey', e.target.value)}
                      placeholder="sk_live_... or sk_test_..."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Webhook Secret</label>
                    <div className="relative">
                      <input
                        type={showSecrets[gateway.id] ? 'text' : 'password'}
                        value={gateway.credentials.webhookSecret || ''}
                        onChange={(e) => updateCredentials(gateway.id, 'webhookSecret', e.target.value)}
                        placeholder="whsec_..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => toggleSecret(gateway.id)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showSecrets[gateway.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id={`test-stripe`} 
                      checked={gateway.testMode} 
                      onChange={(e) => setGateways(prev => prev.map(g => g.id === gateway.id ? {...g, testMode: e.target.checked} : g))}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" 
                    />
                    <label htmlFor={`test-stripe`} className="text-sm text-gray-600">Enable Test Mode</label>
                  </div>
                </div>
              )}

              {/* Crypto Configuration */}
              {gateway.type === 'crypto' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Configure USDT wallet addresses for each network. Users will be able to select their preferred network when paying.
                  </p>
                  
                  {/* BNB Smart Chain */}
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🟡</span>
                        <span className="font-medium">BNB Smart Chain (BEP20)</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gateway.credentials.networks?.bnb?.enabled ?? true}
                          onChange={(e) => updateCryptoNetwork('bnb', 'enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={gateway.credentials.networks?.bnb?.walletAddress || ''}
                      onChange={(e) => updateCryptoNetwork('bnb', 'walletAddress', e.target.value)}
                      placeholder="0x... (BEP20 address)"
                      className="w-full px-3 py-2 border border-yellow-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm bg-white"
                    />
                  </div>
                  
                  {/* Solana */}
                  <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🟣</span>
                        <span className="font-medium">Solana Network</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gateway.credentials.networks?.solana?.enabled ?? true}
                          onChange={(e) => updateCryptoNetwork('solana', 'enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={gateway.credentials.networks?.solana?.walletAddress || ''}
                      onChange={(e) => updateCryptoNetwork('solana', 'walletAddress', e.target.value)}
                      placeholder="... (Solana address)"
                      className="w-full px-3 py-2 border border-purple-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm bg-white"
                    />
                  </div>
                  
                  {/* Ethereum */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg opacity-60">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🔷</span>
                        <span className="font-medium">Ethereum (ERC20)</span>
                        <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">Higher fees</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gateway.credentials.networks?.eth?.enabled ?? false}
                          onChange={(e) => updateCryptoNetwork('eth', 'enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={gateway.credentials.networks?.eth?.walletAddress || ''}
                      onChange={(e) => updateCryptoNetwork('eth', 'walletAddress', e.target.value)}
                      placeholder="0x... (ERC20 address)"
                      className="w-full px-3 py-2 border border-blue-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm bg-white"
                    />
                  </div>
                  
                  {/* Tron */}
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg opacity-60">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">🔴</span>
                        <span className="font-medium">Tron (TRC20)</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={gateway.credentials.networks?.tron?.enabled ?? false}
                          onChange={(e) => updateCryptoNetwork('tron', 'enabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:ring-2 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={gateway.credentials.networks?.tron?.walletAddress || ''}
                      onChange={(e) => updateCryptoNetwork('tron', 'walletAddress', e.target.value)}
                      placeholder="T... (TRC20 address)"
                      className="w-full px-3 py-2 border border-red-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm bg-white"
                    />
                  </div>
                  
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg mt-4">
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> Crypto payments require manual verification. Users will send USDT to the wallet address and submit their transaction hash for confirmation.
                    </p>
                  </div>
                </div>
              )}

              {/* MamoPay Configuration */}
              {gateway.type === 'mamopay' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-2">
                    Mamo Pay is a UAE-based payment gateway. Get your API key from the <a href="https://business.mamopay.com" target="_blank" className="text-emerald-600 underline">Mamo Business Dashboard</a>.
                  </p>
                  
                  <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg mb-4">
                    <input 
                      type="checkbox" 
                      id={`sandbox-${gateway.id}`} 
                      checked={gateway.credentials.sandboxMode ?? true} 
                      onChange={(e) => updateCredentials(gateway.id, 'sandboxMode', e.target.checked)}
                      className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" 
                    />
                    <label htmlFor={`sandbox-${gateway.id}`} className="text-sm text-gray-700">
                      <strong>Sandbox Mode</strong> - Use test environment for development
                    </label>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mamo API Key
                      {gateway.credentials.sandboxMode !== false && (
                        <span className="text-xs text-amber-600 ml-2">(Sandbox)</span>
                      )}
                    </label>
                    <input
                      type="text"
                      value={gateway.credentials.apiKey || ''}
                      onChange={(e) => updateCredentials(gateway.id, 'apiKey', e.target.value)}
                      placeholder={gateway.credentials.sandboxMode !== false ? "sandbox_api_key..." : "live_api_key..."}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Find your API key in Mamo Business Dashboard → Settings → API Keys
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Webhook Secret (Optional)</label>
                    <div className="relative">
                      <input
                        type={showSecrets[gateway.id] ? 'text' : 'password'}
                        value={gateway.credentials.webhookSecret || ''}
                        onChange={(e) => updateCredentials(gateway.id, 'webhookSecret', e.target.value)}
                        placeholder="whsec_..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => toggleSecret(gateway.id)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showSecrets[gateway.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Used to verify webhook signatures for payment notifications
                    </p>
                  </div>
                  
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>How it works:</strong> Mamo Pay creates payment links that users can pay via credit/debit cards or Apple Pay. Payment is automatic and instant.
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end mt-6 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => handleSaveGateway(gateway.id)}
                  disabled={saving === gateway.id}
                  className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50"
                >
                  {saving === gateway.id ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Configuration
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Webhook URLs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-1">Webhook URLs</h3>
        <p className="text-sm text-gray-500 mb-4">Configure these URLs in your payment provider dashboard</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PayPal Webhook</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/paypal`}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 font-mono text-sm"
              />
              <button 
                onClick={() => copyToClipboard(`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/paypal`)}
                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stripe Webhook</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/stripe`}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 font-mono text-sm"
              />
              <button 
                onClick={() => copyToClipboard(`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/stripe`)}
                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">MamoPay Webhook</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/mamopay`}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 font-mono text-sm"
              />
              <button 
                onClick={() => copyToClipboard(`${window.location.origin.replace(':3030', ':5001')}/api/webhooks/mamopay`)}
                className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
