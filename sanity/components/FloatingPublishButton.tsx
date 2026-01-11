'use client';

import React, { useEffect, useState } from 'react';

// Floating publish button that's always visible in top right
export function FloatingPublishButton() {
  const [isDocumentOpen, setIsDocumentOpen] = useState(false);
  
  useEffect(() => {
    // Check if a document is open by looking at the URL
    const checkDocument = () => {
      const path = window.location.pathname + window.location.hash;
      // Check if we're on a document edit page (usually has /desk/ or /intent/)
      const isOpen = path.includes('/desk/') || path.includes('/intent/') || 
                    document.querySelector('[data-testid="document-actions"]') !== null;
      setIsDocumentOpen(isOpen);
    };
    
    checkDocument();
    const interval = setInterval(checkDocument, 500);
    
    // Also listen for navigation changes
    window.addEventListener('popstate', checkDocument);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('popstate', checkDocument);
    };
  }, []);
  
  const handlePublish = () => {
    // Try multiple ways to trigger publish
    // 1. Find and click the publish button in the actions menu
    const publishButton = document.querySelector(
      'button[aria-label*="Publish" i], button[data-testid*="Publish"], [role="menuitem"][data-testid*="Publish"]'
    ) as HTMLElement;
    
    if (publishButton) {
      publishButton.click();
      return;
    }
    
    // 2. Try to open the actions menu first, then click publish
    const actionsButton = document.querySelector(
      '[data-testid="document-actions"] > button, button[aria-label*="actions" i]'
    ) as HTMLElement;
    
    if (actionsButton) {
      actionsButton.click();
      // Wait a bit for menu to open, then click publish
      setTimeout(() => {
        const publishBtn = document.querySelector(
          'button[aria-label*="Publish" i], [role="menuitem"][data-testid*="Publish"]'
        ) as HTMLElement;
        if (publishBtn) {
          publishBtn.click();
        }
      }, 200);
    }
  };
  
  if (!isDocumentOpen) {
    return null;
  }
  
  return (
    <button
      onClick={handlePublish}
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 99999,
        padding: '0.875rem 1.75rem',
        fontSize: '1rem',
        fontWeight: 600,
        minWidth: '140px',
        minHeight: '44px',
        backgroundColor: '#2276fc',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        transition: 'background-color 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#1e6ae8';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = '#2276fc';
      }}
      title="Publish document"
    >
      Publish
    </button>
  );
}
