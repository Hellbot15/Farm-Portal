import React, { useState } from "react";
import { downloadCSV, downloadJSON, downloadPDF, downloadFarmWideReport } from "../utils/exportUtils";
import { useI18n } from "../i18n/i18n.jsx";

function EnhancedExportButton({ dataType, title, showFarmWide = false }) {
  const [isExporting, setIsExporting] = useState(false);
  const { t } = useI18n();

  const handleExport = async (format, isFarmWide = false) => {
    setIsExporting(true);
    try {
      let data;
      
      if (isFarmWide) {
        data = await downloadFarmWideReport(dataType);
      } else {
        data = JSON.parse(localStorage.getItem(dataType) || "[]");
      }
      
      const filename = `${dataType}-${isFarmWide ? 'farm-wide' : 'local'}-${new Date().toISOString().split('T')[0]}`;
      
      switch (format) {
        case 'csv':
          downloadCSV(`${filename}.csv`, data);
          break;
        case 'json':
          downloadJSON(`${filename}.json`, data);
          break;
        case 'pdf':
          downloadPDF(`${filename}.pdf`, data, title);
          break;
        default:
          throw new Error('Unsupported format');
      }
    } catch (error) {
      alert(`Export failed: ${error.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button 
        onClick={() => document.getElementById(`export-menu-${dataType}`).classList.toggle('show')}
        disabled={isExporting}
        style={{
          background: '#2c3e50',
          color: 'white',
          border: 'none',
          padding: '10px 15px',
          borderRadius: '4px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        {isExporting ? '⏳' : '📊'} {t('export')} {title}
        <span style={{ fontSize: '12px' }}>▼</span>
      </button>
      
      <div 
        id={`export-menu-${dataType}`}
        style={{
          position: 'absolute',
          top: '100%',
          right: '0',
          background: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          zIndex: 1000,
          minWidth: '200px',
          display: 'none'
        }}
      >
        <div style={{ padding: '10px', borderBottom: '1px solid #eee', fontWeight: 'bold', fontSize: '14px' }}>
          Export Format
        </div>
        
        <div style={{ padding: '5px 0' }}>
          <button 
            onClick={() => handleExport('csv', false)}
            style={{
              width: '100%',
              padding: '8px 15px',
              border: 'none',
              background: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            📄 CSV (Local Data)
          </button>
          
          <button 
            onClick={() => handleExport('json', false)}
            style={{
              width: '100%',
              padding: '8px 15px',
              border: 'none',
              background: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            📋 JSON (Local Data)
          </button>
          
          <button 
            onClick={() => handleExport('pdf', false)}
            style={{
              width: '100%',
              padding: '8px 15px',
              border: 'none',
              background: 'none',
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            📑 PDF (Local Data)
          </button>
          
          {showFarmWide && (
            <>
              <div style={{ height: '1px', background: '#eee', margin: '5px 0' }}></div>
              <div style={{ padding: '5px 15px', fontSize: '12px', color: '#666', fontWeight: 'bold' }}>
                Farm-Wide Reports
              </div>
              
              <button 
                onClick={() => handleExport('csv', true)}
                style={{
                  width: '100%',
                  padding: '8px 15px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🌐 CSV (Farm-Wide)
              </button>
              
              <button 
                onClick={() => handleExport('json', true)}
                style={{
                  width: '100%',
                  padding: '8px 15px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🌐 JSON (Farm-Wide)
              </button>
              
              <button 
                onClick={() => handleExport('pdf', true)}
                style={{
                  width: '100%',
                  padding: '8px 15px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                🌐 PDF (Farm-Wide)
              </button>
            </>
          )}
        </div>
      </div>
      
      <style jsx>{`
        #export-menu-${dataType}.show {
          display: block !important;
        }
        
        #export-menu-${dataType} button:hover {
          background-color: #f5f5f5;
        }
      `}</style>
    </div>
  );
}

export default EnhancedExportButton;
