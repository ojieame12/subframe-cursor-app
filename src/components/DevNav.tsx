import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export function DevNav() {
  const location = useLocation();

  // Only show in development
  if (import.meta.env.PROD) return null;

  const links = [
    { path: '/', label: 'Landing' },
    { path: '/preview', label: 'Template Preview' },
    { path: '/start', label: 'Intake Form' },
    { path: '/review', label: 'Review' },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-black/90 text-white p-3 rounded-lg shadow-xl backdrop-blur-sm">
      <div className="text-xs text-gray-400 mb-2">Dev Navigation</div>
      <div className="flex gap-2">
        {links.map(link => (
          <Link
            key={link.path}
            to={link.path}
            className={`px-3 py-1 rounded text-sm transition ${
              location.pathname === link.path
                ? 'bg-white text-black'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}