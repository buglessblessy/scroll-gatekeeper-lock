import React, { useState } from 'react';

export default function App() {
  const [legalScrolled, setLegalScrolled] = useState(false);
  const [matrixScrolled, setMatrixScrolled] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  // 1. Tracks vertical scrolling through the long legal document
  const handleLegalScroll = (e) => {
    // Triggers when user scrolls past 20px from top
    if (e.target.scrollTop > 20) {
      setLegalScrolled(true);
    }
  };

  // 2. Tracks horizontal scrolling through the data permission grid
  const handleMatrixScroll = (e) => {
    // Triggers when user scrolls past 20px from left
    if (e.target.scrollLeft > 20) {
      setMatrixScrolled(true);
    }
  };

  // Button unlocks only when BOTH scroll actions are completed
  const dynamicUnlock = legalScrolled && matrixScrolled;

  return (
    <div style={{ 
      maxWidth: '650px', 
      margin: '40px auto', 
      padding: '24px', 
      fontFamily: 'Segoe UI, Roboto, Helvetica, sans-serif',
      color: '#333',
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: '1px solid #eaeaea'
    }}>
      <h2 style={{ margin: '0 0 8px 0', fontSize: '24px', color: '#111' }}>Account Activation Gatekeeper</h2>
      <p style={{ margin: '0 0 24px 0', color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
        To continue setting up your developer portal account, security compliance dictates that you thoroughly scroll down through our Policy Document and scroll right across our full Data Sharing Ledger Matrix.
      </p>

      {/* COMPLIANCE CHECKLIST BAR */}
      <div style={{ 
        display: 'flex', 
        gap: '16px', 
        marginBottom: '20px', 
        padding: '12px 16px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px',
        fontSize: '13px',
        fontWeight: '600'
      }}>
        <div style={{ color: legalScrolled ? '#2e7d32' : '#c62828', display: 'flex', alignItems: 'center', gap: '6px' }}>
          {legalScrolled ? '✅' : '❌'} 1. Document Read Verified
        </div>
        <div style={{ color: matrixScrolled ? '#2e7d32' : '#c62828', display: 'flex', alignItems: 'center', gap: '6px' }}>
          {matrixScrolled ? '✅' : '❌'} 2. Matrix Edge Inspected
        </div>
      </div>

      {/* PANEL 1: VERTICAL TERMS OF SERVICE SCROLL */}
      <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#555', marginBottom: '6px', uppercase: 'true' }}>
        SECTION 1.0 // TERMS OF SERVICE CONTRACT
      </label>
      <div 
        onScroll={handleLegalScroll} 
        style={{ 
          height: '140px', 
          overflowY: 'scroll', 
          border: '1px solid #ccc', 
          borderRadius: '6px',
          backgroundColor: '#fafafa',
          marginBottom: '24px'
        }}
      >
        {/* Inner container taller than window to force vertical scrollbar */}
        <div style={{ height: '450px', padding: '12px', fontSize: '13px', lineHeight: '1.6', color: '#444' }}>
          <p style={{ fontWeight: 'bold', color: '#0052cc', margin: '0 0 8px 0' }}>👇 PLEASE SCROLL COMPLETELY DOWN THROUGH THIS DOCUMENT 👇</p>
          <p>Welcome to our cloud infrastructure platform. By provisioning containers, deploying runtime systems, or transmitting data packages within this ecosystem, you legally bind yourself to these operational constraints.</p>
          <p>You agree not to deploy automated extraction engines, crypto-mining daemon hooks, or recursive pipeline strain networks that purposefully consume shared cluster computing configurations.</p>
          <p>Data caching nodes remain subject to sudden automated snapshots. Backup nodes are managed automatically across three physical geographic availability tracking environments.</p>
          <p style={{ fontWeight: 'bold', color: '#2e7d32', margin: '12px 0 0 0' }}>🎉 Verification Success: You have reached the bottom statement boundary.</p>
        </div>
      </div>

      {/* PANEL 2: HORIZONTAL LEDGER MATRIX SCROLL */}
      <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', color: '#555', marginBottom: '6px' }}>
        SECTION 2.0 // COMPLIANCE DATA DISTRIBUTION MATRIX
      </label>
      <div 
        onScroll={handleMatrixScroll} 
        style={{ 
          overflowX: 'scroll', 
          border: '1px solid #ccc', 
          borderRadius: '6px',
          backgroundColor: '#fafafa',
          marginBottom: '28px'
        }}
      >
        {/* Inner container wider than window to force horizontal scrollbar */}
        <div style={{ width: '900px', padding: '12px' }}>
          <p style={{ fontWeight: 'bold', color: '#0052cc', fontSize: '13px', margin: '0 0 8px 0' }}>👉 PLEASE SCROLL ALL THE WAY TO THE RIGHT EDGE 👉</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', fontFamily: 'monospace' }}>
            <thead>
              <tr style={{ background: '#f0f0f0', borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                <th style={{ padding: '8px' }}>DATA SCOPE</th>
                <th style={{ padding: '8px' }}>ENCRYPTION HASH</th>
                <th style={{ padding: '8px' }}>SHARING HOOK</th>
                <th style={{ padding: '8px' }}>COMPLIANCE BOUNDARY</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px', fontWeight: 'bold' }}>User Profiles</td>
                <td style={{ padding: '8px', color: '#666' }}>AES-GCM-256-SALTED</td>
                <td style={{ padding: '8px' }}>Internal Auth Only</td>
                <td style={{ padding: '8px', color: '#2e7d32', fontWeight: 'bold' }}>🎉 Edge Checked! GDPR Compliant</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* INTERACTIVE ACTION BLOCK */}
      <button 
        disabled={!dynamicUnlock}
        onClick={() => setIsAccepted(true)}
        style={{
          width: '100%',
          padding: '14px',
          fontSize: '15px',
          fontWeight: 'bold',
          borderRadius: '8px',
          border: 'none',
          cursor: dynamicUnlock ? 'pointer' : 'not-allowed',
          backgroundColor: dynamicUnlock ? '#0052cc' : '#e0e0e0',
          color: dynamicUnlock ? '#ffffff' : '#a0a0a0',
          transition: 'all 0.2s ease-in-out',
          boxShadow: dynamicUnlock ? '0 4px 12px rgba(0, 82, 204, 0.2)' : 'none'
        }}
      >
        {dynamicUnlock ? "Activate Sandbox Environment" : "Scroll Both Boxes to Unlock System"}
      </button>

      {isAccepted && (
        <div style={{ 
          marginTop: '16px', 
          padding: '12px', 
          backgroundColor: '#e8f5e9', 
          border: '1px solid #a5d6a7', 
          color: '#1b5e20', 
          borderRadius: '6px', 
          textAlign: 'center', 
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          🚀 Core Pipeline Initialized. Check your console log!
        </div>
      )}
    </div>
  );
}