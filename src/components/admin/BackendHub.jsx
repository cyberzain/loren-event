import { useState } from 'react';
import {
  Server,
  Database,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Download,
  Upload,
  Play,
  Code2,
  Lock,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import {
  getBackendConfig,
  saveBackendConfig,
  exportDatabaseJson,
  importDatabaseJson
} from '../../services/storage';
import { apiClient } from '../../services/apiClient';

export default function BackendHub({ onRefresh }) {
  const [config, setConfig] = useState(getBackendConfig());
  const [copiedKey, setCopiedKey] = useState(null);
  const [testResult, setTestResult] = useState(null);
  const [testing, setTesting] = useState(false);
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState(null);
  const [activeEndpoint, setActiveEndpoint] = useState('inquiries-get');

  function handleSaveConfig(updates) {
    const updated = saveBackendConfig({ ...config, ...updates });
    setConfig(updated);
    if (onRefresh) onRefresh();
  }

  async function runConnectionTest() {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await apiClient.testConnection(config.apiBaseUrl);
      setTestResult(res);
    } catch (err) {
      setTestResult({ ok: false, status: 0, latencyMs: 0, message: err.message });
    } finally {
      setTesting(false);
    }
  }

  function copyToClipboard(text, key) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  function downloadJsonFile() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(exportDatabaseJson());
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'loren_event_seed_database.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  function handleImportSubmit(e) {
    e.preventDefault();
    const res = importDatabaseJson(importText);
    setImportStatus(res);
    if (res.success && onRefresh) onRefresh();
  }

  const endpoints = [
    {
      id: 'inquiries-get',
      method: 'GET',
      path: '/api/v1/inquiries',
      title: 'List All Client Inquiries',
      description: 'Fetch inquiries with optional filtering by status or occasion.',
      headers: { 'Authorization': 'Bearer <token>' },
      params: '?status=new&occasion=WEDDINGS',
      response: [
        {
          id: 'inq-101',
          name: 'Fatima Al-Saadi (فاطمة السعدي)',
          phone: '+967 771 234 567',
          occasion: 'WEDDINGS',
          date: 'Jan 15, 2027',
          location: 'Khormaksar Waterfront Hall · Aden',
          notes: 'Twilight bridal canopy setup with cascading blush roses...',
          status: 'new',
          createdAt: '2026-11-22T19:30:00Z',
          quote: '$1,800'
        }
      ]
    },
    {
      id: 'inquiries-post',
      method: 'POST',
      path: '/api/v1/inquiries',
      title: 'Submit Inquiry (Public Storefront)',
      description: 'Called when a client submits the booking consultation form.',
      headers: { 'Content-Type': 'application/json' },
      requestBody: {
        name: 'Client Name',
        phone: '+967 7...',
        occasion: 'WEDDINGS | ENGAGEMENTS | CONTRACTS | CELEBRATIONS',
        date: 'Estimated Date',
        location: 'Khormaksar, Aden',
        notes: 'Special styling requests'
      },
      response: {
        success: true,
        id: 'inq-1732314567890',
        message: 'Inquiry registered successfully'
      }
    },
    {
      id: 'inquiries-patch',
      method: 'PATCH',
      path: '/api/v1/inquiries/:id/status',
      title: 'Update Inquiry Workflow Status',
      description: 'Update client progress status from Admin dashboard.',
      headers: { 'Authorization': 'Bearer <token>', 'Content-Type': 'application/json' },
      requestBody: {
        status: 'new | contacted | confirmed | completed | cancelled'
      },
      response: {
        success: true,
        updatedId: 'inq-101',
        newStatus: 'confirmed'
      }
    },
    {
      id: 'events-get',
      method: 'GET',
      path: '/api/v1/events',
      title: 'Get Public Showcases',
      description: 'Fetch gallery portfolio items shown on public storefront.',
      headers: {},
      response: [
        {
          id: 1,
          category: 'WEDDINGS',
          tag: 'زفاف · Bridal Canopy',
          title: 'Twilight Floral Canopy',
          place: 'Khormaksar · Aden',
          price: 'Bespoke Design',
          image: 'https://images.unsplash.com/...',
          description: 'Evening outdoor wedding canopy with warm lanterns...'
        }
      ]
    },
    {
      id: 'events-post',
      method: 'POST',
      path: '/api/v1/events',
      title: 'Create New Portfolio Showcase',
      description: 'Publish a new design setup to the live website.',
      headers: { 'Authorization': 'Bearer <token>', 'Content-Type': 'application/json' },
      requestBody: {
        title: 'Bespoke Floral Arch',
        category: 'ENGAGEMENTS',
        tag: 'خطوبة · Ring Display',
        place: 'Aden, Yemen',
        price: 'Bespoke Package',
        image: 'https://...',
        description: 'Luxury ring presentation table...'
      },
      response: {
        success: true,
        id: 7,
        message: 'Showcase published'
      }
    },
    {
      id: 'health-get',
      method: 'GET',
      path: '/api/v1/health',
      title: 'Server Health & Ping',
      description: 'Ping endpoint used by the admin dashboard connection tester.',
      headers: {},
      response: {
        status: 'ok',
        version: '1.0.0',
        uptime: 84390,
        timestamp: '2026-11-22T23:00:00Z'
      }
    }
  ];

  const currentEndpoint = endpoints.find(e => e.id === activeEndpoint) || endpoints[0];

  return (
    <div className="backend-hub-root">
      {/* Collaboration Banner */}
      <div className="backend-hero-banner">
        <div className="banner-badge">
          <Layers size={13} />
          <span>COLLABORATION ARCHITECTURE</span>
        </div>
        <h2>Backend Developer Handover Hub</h2>
        <p>
          This dashboard is fully decoupled from the backend. Your backend collaborator can build
          the server in Node.js, Python, Go, or PHP. All API contracts, payload schemas, and seeder data
          are provided below for immediate plug-and-play integration.
        </p>
      </div>

      {/* Integration Mode & Connection Tester */}
      <div className="admin-panel live-tester-panel">
        <div className="panel-header">
          <div>
            <h3>API Connection & Runtime Mode</h3>
            <p>Switch between client-side simulation (Mock) and live server connection</p>
          </div>
          <div className="mode-toggle-group">
            <button
              className={`mode-btn ${config.mode === 'mock' ? 'active' : ''}`}
              onClick={() => handleSaveConfig({ mode: 'mock' })}
            >
              Mock Storage (Offline)
            </button>
            <button
              className={`mode-btn ${config.mode === 'live' ? 'active' : ''}`}
              onClick={() => handleSaveConfig({ mode: 'live' })}
            >
              Live API Backend
            </button>
          </div>
        </div>

        <div className="tester-inputs-grid">
          <div className="tester-input-field">
            <label>API Base URL (e.g. Node / Express / FastAPI server)</label>
            <div className="url-input-wrap">
              <Server size={16} />
              <input
                type="text"
                value={config.apiBaseUrl}
                onChange={e => handleSaveConfig({ apiBaseUrl: e.target.value })}
                placeholder="http://localhost:5000/api/v1"
              />
            </div>
          </div>

          <div className="tester-input-field">
            <label>Bearer API Secret / Token</label>
            <div className="url-input-wrap">
              <Lock size={16} />
              <input
                type="text"
                value={config.apiKey}
                onChange={e => handleSaveConfig({ apiKey: e.target.value })}
                placeholder="loren_live_sec_..."
              />
            </div>
          </div>

          <div className="tester-action-col">
            <button
              className="button button-primary"
              onClick={runConnectionTest}
              disabled={testing}
            >
              <Play size={15} />
              <span>{testing ? 'Testing...' : 'Test Connection'}</span>
            </button>
          </div>
        </div>

        {testResult && (
          <div className={`test-result-box ${testResult.ok ? 'success' : 'error'}`}>
            <div className="test-result-icon">
              {testResult.ok ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            </div>
            <div className="test-result-text">
              <strong>{testResult.ok ? 'Connection Healthy (200 OK)' : 'Connection Failed'}</strong>
              <p>{testResult.message}</p>
              <small>Response Time: {testResult.latencyMs} ms · Mode: {testResult.mode.toUpperCase()}</small>
            </div>
          </div>
        )}
      </div>

      {/* API Endpoint Documentation & Explorer */}
      <div className="admin-panel api-contract-panel">
        <div className="panel-header">
          <div>
            <h3>REST API Contract & Documentation</h3>
            <p>Ready for your backend collaborator to implement</p>
          </div>
          <span className="api-spec-tag">REST / JSON · v1.0</span>
        </div>

        <div className="contract-browser-split">
          {/* Endpoint List Selector */}
          <div className="endpoints-sidebar-list">
            {endpoints.map(ep => (
              <button
                key={ep.id}
                className={`endpoint-selector-btn ${activeEndpoint === ep.id ? 'active' : ''}`}
                onClick={() => setActiveEndpoint(ep.id)}
              >
                <span className={`method-badge ${ep.method.toLowerCase()}`}>{ep.method}</span>
                <span className="ep-path">{ep.path}</span>
              </button>
            ))}
          </div>

          {/* Endpoint Inspector View */}
          <div className="endpoint-inspector-box">
            <div className="inspector-header">
              <div className="inspector-title-row">
                <span className={`method-badge ${currentEndpoint.method.toLowerCase()}`}>{currentEndpoint.method}</span>
                <h4>{currentEndpoint.path}</h4>
              </div>
              <p>{currentEndpoint.description}</p>
            </div>

            {currentEndpoint.headers && Object.keys(currentEndpoint.headers).length > 0 && (
              <div className="inspector-section">
                <span className="section-subtitle">Required Headers:</span>
                <pre className="code-block">
                  {JSON.stringify(currentEndpoint.headers, null, 2)}
                </pre>
              </div>
            )}

            {currentEndpoint.requestBody && (
              <div className="inspector-section">
                <div className="section-sub-header">
                  <span className="section-subtitle">Request Body Payload:</span>
                  <button
                    className="copy-snippet-btn"
                    onClick={() => copyToClipboard(JSON.stringify(currentEndpoint.requestBody, null, 2), 'req')}
                  >
                    {copiedKey === 'req' ? <Check size={12}/> : <Copy size={12}/>}
                    <span>{copiedKey === 'req' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="code-block">
                  {JSON.stringify(currentEndpoint.requestBody, null, 2)}
                </pre>
              </div>
            )}

            <div className="inspector-section">
              <div className="section-sub-header">
                <span className="section-subtitle">Response Schema (200 OK):</span>
                <button
                  className="copy-snippet-btn"
                  onClick={() => copyToClipboard(JSON.stringify(currentEndpoint.response, null, 2), 'res')}
                >
                  {copiedKey === 'res' ? <Check size={12}/> : <Copy size={12}/>}
                  <span>{copiedKey === 'res' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="code-block response-code">
                {JSON.stringify(currentEndpoint.response, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Database Seeder & JSON Tools */}
      <div className="overview-split-row">
        {/* Export Seeder */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h3>Database Seeder & JSON Export</h3>
              <p>Export all inquiries and showcases to seed your collaborator's database</p>
            </div>
            <Database size={20} className="panel-icon-dim" />
          </div>

          <div className="seeder-export-content">
            <p className="seeder-info-text">
              Contains the complete database state for Loren Event (inquiries, showcases, and configuration) in standard JSON format ready for PostgreSQL, MongoDB, or MySQL seed scripts.
            </p>
            <div className="seeder-btn-row">
              <button className="button button-primary" onClick={downloadJsonFile}>
                <Download size={16} />
                <span>Download Seeder JSON</span>
              </button>
              <button
                className="button button-secondary"
                onClick={() => copyToClipboard(exportDatabaseJson(), 'db-json')}
              >
                {copiedKey === 'db-json' ? <Check size={16}/> : <Copy size={16}/>}
                <span>{copiedKey === 'db-json' ? 'Copied to Clipboard' : 'Copy JSON'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Environment Reference */}
        <div className="admin-panel">
          <div className="panel-header">
            <div>
              <h3>Frontend .env Integration</h3>
              <p>Configuration template for production deployment</p>
            </div>
            <Code2 size={20} className="panel-icon-dim" />
          </div>

          <div className="env-template-box">
            <pre className="code-block">
{`# Loren Event Frontend Environment Config
VITE_API_URL=https://api.lorenevent.com/api/v1
VITE_API_MODE=live
VITE_BRAND_NAME="Loren Event"
VITE_DESIGNER="@sar.h_kh"
VITE_LOCATION="Yemen-Khormaksar"`}
            </pre>
            <button
              className="copy-snippet-btn mt-2"
              onClick={() => copyToClipboard('VITE_API_URL=https://api.lorenevent.com/api/v1\nVITE_API_MODE=live\nVITE_BRAND_NAME="Loren Event"', 'env-copy')}
            >
              {copiedKey === 'env-copy' ? <Check size={13}/> : <Copy size={13}/>}
              <span>{copiedKey === 'env-copy' ? 'Copied .env' : 'Copy .env sample'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
