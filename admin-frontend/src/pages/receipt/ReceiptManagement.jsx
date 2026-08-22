import { useEffect, useState } from 'react';
import './ReceiptManagement.css';

const API = 'http://localhost:5000/api/market';

function ReceiptManagement() {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [uploadPreview, setUploadPreview] = useState(null);
  const [uploadBase64, setUploadBase64] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  const fetchMarkets = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(API, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (data.success) { setMarkets(data.data); if (data.data.length > 0 && !selected) setSelected(data.data[0]); }
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchMarkets(); }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { setUploadBase64(ev.target.result); setUploadPreview(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    if (!selected || !uploadBase64) return;
    setSaving(true);
    setSuccess('');
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`${API}/${selected._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ receiptImage: uploadBase64 }),
      });
      const data = await res.json();
      if (data.success) { setSuccess('Receipt updated successfully!'); setUploadPreview(null); setUploadBase64(''); fetchMarkets(); }
    } catch {}
    setSaving(false);
  };

  const currentReceipt = selected?.receiptImage;

  return (
    <div className="receipt-page">
      <div className="receipt-header">
        <h1>Market Receipt</h1>
        <p>Upload and manage the daily market receipt image shown on the public website.</p>
      </div>

      {loading ? <div className="receipt-loading">Loading...</div> : (
        <div className="receipt-grid">
          <div className="receipt-sidebar">
            <h3>Market Entries</h3>
            {markets.map((m) => (
              <button key={m._id} type="button" className={`receipt-entry${selected?._id === m._id ? ' active' : ''}`} onClick={() => { setSelected(m); setUploadPreview(null); setUploadBase64(''); }}>
                <strong>{m.marketName}</strong>
                <span>{new Date(m.date).toLocaleDateString('mr-IN')}</span>
                <span className={m.receiptImage ? 'receipt-has' : 'receipt-missing'}>{m.receiptImage ? '✅ Receipt uploaded' : '⚠️ No receipt'}</span>
              </button>
            ))}
          </div>

          <div className="receipt-main">
            {selected ? (
              <>
                <div className="receipt-title-row">
                  <div>
                    <h2>{selected.marketName}</h2>
                    <span>{new Date(selected.date).toLocaleDateString('mr-IN')}</span>
                  </div>
                </div>

                {success && <div className="receipt-success">{success}</div>}

                <div className="receipt-current">
                  <h3>Current Receipt Image</h3>
                  {currentReceipt ? (
                    <img src={currentReceipt} alt="Market receipt" className="receipt-img" />
                  ) : (
                    <div className="receipt-no-img">⚠️ No receipt uploaded yet.</div>
                  )}
                </div>

                <div className="receipt-upload-section">
                  <h3>Upload New Receipt</h3>
                  <label htmlFor="receiptFile" className="receipt-upload-box">
                    {uploadPreview ? (
                      <img src={uploadPreview} alt="Preview" className="receipt-preview" />
                    ) : (
                      <><span className="receipt-upload-icon">📄</span><strong>Click to upload receipt image</strong><span>JPG, PNG or WEBP • Max 5MB</span></>
                    )}
                  </label>
                  <input id="receiptFile" type="file" accept="image/*" hidden onChange={handleFileChange} />

                  {uploadBase64 && (
                    <button type="button" className="receipt-save-btn" onClick={handleSave} disabled={saving}>{saving ? 'Uploading...' : '✅ Save Receipt'}</button>
                  )}
                </div>
              </>
            ) : (
              <div className="receipt-empty">Select a market entry to manage its receipt.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ReceiptManagement;