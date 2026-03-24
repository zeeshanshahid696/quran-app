import React, { useState, useEffect } from 'react'
import { Megaphone, Eye, EyeOff, TestTube, Code, Save, AlertCircle, CheckCircle } from 'lucide-react'
import api from '../lib/api'

export default function Ads() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  
  // Ad settings
  const [adSettings, setAdSettings] = useState({
    enabled: true,
    showForFreeUsersOnly: true,
    
    // Google AdMob
    admobEnabled: false,
    admobAppId: '',
    admobBannerUnitId: '',
    admobInterstitialUnitId: '',
    admobRewardedUnitId: '',
    
    // Facebook Audience Network
    fanEnabled: false,
    fanBannerPlacementId: '',
    fanInterstitialPlacementId: '',
    
    // Custom Ads
    customAdEnabled: false,
    customBannerCode: '',
    customInterstitialCode: '',
    
    // Placement settings
    showOnHome: true,
    showOnReading: true,
    showOnBookmarks: false,
    showAfterSurah: false,
    
    // Frequency
    interstitialFrequency: 3, // Show after every X actions
    bannerRefreshRate: 60, // seconds
  })

  useEffect(() => {
    loadAdSettings()
  }, [])

  const loadAdSettings = async () => {
    try {
      const response = await api.get('/admin/settings')
      if (response.data?.success && response.data.data?.ads) {
        const ads = response.data.data.ads
        setAdSettings(prev => ({
          ...prev,
          enabled: ads['ads.enabled']?.value === 'true',
          admobEnabled: ads['ads.admob.enabled']?.value === 'true',
          admobAppId: ads['ads.admob.appId']?.value || '',
          admobBannerUnitId: ads['ads.admob.bannerUnitId']?.value || '',
          admobInterstitialUnitId: ads['ads.admob.interstitialUnitId']?.value || '',
          showOnHome: ads['ads.showOnHome']?.value !== 'false',
          showOnReading: ads['ads.showOnReading']?.value !== 'false',
          showAfterSurah: ads['ads.showAfterSurah']?.value === 'true',
        }))
      }
    } catch (error) {
      console.log('Using default ad settings')
    }
  }

  const handleSave = async () => {
    setLoading(true)
    setMessage({ type: '', text: '' })
    
    try {
      const settings = {
        'ads.enabled': adSettings.enabled.toString(),
        'ads.freeUsersOnly': adSettings.showForFreeUsersOnly.toString(),
        
        // AdMob
        'ads.admob.enabled': adSettings.admobEnabled.toString(),
        'ads.admob.appId': adSettings.admobAppId,
        'ads.admob.bannerUnitId': adSettings.admobBannerUnitId,
        'ads.admob.interstitialUnitId': adSettings.admobInterstitialUnitId,
        'ads.admob.rewardedUnitId': adSettings.admobRewardedUnitId,
        
        // FAN
        'ads.fan.enabled': adSettings.fanEnabled.toString(),
        'ads.fan.bannerPlacementId': adSettings.fanBannerPlacementId,
        'ads.fan.interstitialPlacementId': adSettings.fanInterstitialPlacementId,
        
        // Custom
        'ads.custom.enabled': adSettings.customAdEnabled.toString(),
        
        // Placements
        'ads.showOnHome': adSettings.showOnHome.toString(),
        'ads.showOnReading': adSettings.showOnReading.toString(),
        'ads.showOnBookmarks': adSettings.showOnBookmarks.toString(),
        'ads.showAfterSurah': adSettings.showAfterSurah.toString(),
        
        // Frequency
        'ads.interstitialFrequency': adSettings.interstitialFrequency.toString(),
        'ads.bannerRefreshRate': adSettings.bannerRefreshRate.toString(),
      }
      
      await api.put('/admin/settings', settings)
      setMessage({ type: 'success', text: 'Ad settings saved successfully!' })
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to save ad settings' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ad Management</h1>
          <p className="text-gray-500 mt-1">Configure ads for your mobile app</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Message */}
      {message.text && (
        <div className={`p-4 rounded-lg flex items-center gap-2 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {message.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {message.text}
        </div>
      )}

      {/* Main Toggle */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Megaphone className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Enable Ads</h3>
              <p className="text-sm text-gray-500">Show ads in your mobile app</p>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={adSettings.enabled}
              onChange={(e) => setAdSettings({ ...adSettings, enabled: e.target.checked })}
            />
            <div className="w-14 h-7 bg-gray-200 peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-600"></div>
          </label>
        </div>
        
        {adSettings.enabled && (
          <div className="mt-4 pt-4 border-t">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={adSettings.showForFreeUsersOnly}
                onChange={(e) => setAdSettings({ ...adSettings, showForFreeUsersOnly: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-sm text-gray-700">Show ads only for free users (Premium users see no ads)</span>
            </label>
          </div>
        )}
      </div>

      {/* Google AdMob */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Google AdMob</h3>
              <p className="text-sm text-gray-500">Configure Google AdMob ads</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={adSettings.admobEnabled}
                onChange={(e) => setAdSettings({ ...adSettings, admobEnabled: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>
        </div>
        
        {adSettings.admobEnabled && (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">AdMob App ID</label>
              <input
                type="text"
                value={adSettings.admobAppId}
                onChange={(e) => setAdSettings({ ...adSettings, admobAppId: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                placeholder="ca-app-pub-XXXXXXX~YYYYYYY"
              />
              <p className="text-xs text-gray-500 mt-1">Find in AdMob Console → Apps → App Settings</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Banner Ad Unit ID</label>
                <input
                  type="text"
                  value={adSettings.admobBannerUnitId}
                  onChange={(e) => setAdSettings({ ...adSettings, admobBannerUnitId: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                  placeholder="ca-app-pub-XXXXXXX/YYYYYYY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interstitial Ad Unit ID</label>
                <input
                  type="text"
                  value={adSettings.admobInterstitialUnitId}
                  onChange={(e) => setAdSettings({ ...adSettings, admobInterstitialUnitId: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                  placeholder="ca-app-pub-XXXXXXX/YYYYYYY"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rewarded Ad Unit ID (Optional)</label>
              <input
                type="text"
                value={adSettings.admobRewardedUnitId}
                onChange={(e) => setAdSettings({ ...adSettings, admobRewardedUnitId: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                placeholder="ca-app-pub-XXXXXXX/YYYYYYY"
              />
            </div>
          </div>
        )}
      </div>

      {/* Facebook Audience Network */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Facebook Audience Network</h3>
              <p className="text-sm text-gray-500">Configure Facebook ads</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={adSettings.fanEnabled}
                onChange={(e) => setAdSettings({ ...adSettings, fanEnabled: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
          </div>
        </div>
        
        {adSettings.fanEnabled && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Banner Placement ID</label>
                <input
                  type="text"
                  value={adSettings.fanBannerPlacementId}
                  onChange={(e) => setAdSettings({ ...adSettings, fanBannerPlacementId: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                  placeholder="XXXXXXX_XXXXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Interstitial Placement ID</label>
                <input
                  type="text"
                  value={adSettings.fanInterstitialPlacementId}
                  onChange={(e) => setAdSettings({ ...adSettings, fanInterstitialPlacementId: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none font-mono text-sm"
                  placeholder="XXXXXXX_XXXXXXX"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ad Placements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold">Ad Placements</h3>
          <p className="text-sm text-gray-500">Choose where to show ads in the app</p>
        </div>
        <div className="p-6 space-y-3">
          {[
            { key: 'showOnHome', label: 'Home Screen', desc: 'Show banner ad on home screen' },
            { key: 'showOnReading', label: 'Reading Page', desc: 'Show banner ad while reading Quran' },
            { key: 'showOnBookmarks', label: 'Bookmarks Screen', desc: 'Show banner ad on bookmarks' },
            { key: 'showAfterSurah', label: 'After Surah Completion', desc: 'Show interstitial ad after finishing a surah' },
          ].map(placement => (
            <div key={placement.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{placement.label}</p>
                <p className="text-sm text-gray-500">{placement.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={adSettings[placement.key as keyof typeof adSettings] as boolean}
                  onChange={(e) => setAdSettings({ ...adSettings, [placement.key]: e.target.checked })}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Frequency */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold">Ad Frequency</h3>
          <p className="text-sm text-gray-500">Control how often ads are shown</p>
        </div>
        <div className="p-6 grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Interstitial Frequency</label>
            <input
              type="number"
              min="1"
              value={adSettings.interstitialFrequency}
              onChange={(e) => setAdSettings({ ...adSettings, interstitialFrequency: parseInt(e.target.value) || 3 })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">Show interstitial ad after every X actions</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Banner Refresh Rate (seconds)</label>
            <input
              type="number"
              min="30"
              value={adSettings.bannerRefreshRate}
              onChange={(e) => setAdSettings({ ...adSettings, bannerRefreshRate: parseInt(e.target.value) || 60 })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">How often banner ads refresh</p>
          </div>
        </div>
      </div>

      {/* Integration Guide */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">Integration Guide</h3>
        <div className="text-sm text-blue-800 space-y-2">
          <p><strong>Step 1:</strong> Create an AdMob account at <a href="https://admob.google.com" target="_blank" className="underline">admob.google.com</a></p>
          <p><strong>Step 2:</strong> Add your app and create ad units (Banner, Interstitial)</p>
          <p><strong>Step 3:</strong> Copy the App ID and Ad Unit IDs into the fields above</p>
          <p><strong>Step 4:</strong> The mobile app will automatically use these settings when configured</p>
        </div>
        <div className="mt-4 p-4 bg-white rounded-lg">
          <p className="text-sm font-medium text-gray-700 mb-2">Mobile App Configuration:</p>
          <code className="text-xs bg-gray-100 p-2 rounded block">
            // The app reads settings from /api/admin/settings<br/>
            // Ad IDs are fetched automatically when the app starts
          </code>
        </div>
      </div>
    </div>
  )
}
