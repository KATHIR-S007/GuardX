/**
 * Permission List Component
 * Display permissions with grouping and details
 */

import React, { useState } from 'react';
import PermissionRow from './PermissionRow';

function PermissionList({ permissions = [], showDescriptions = true }) {
  const [expandedId, setExpandedId] = useState(null);

  // Group permissions by level
  const grouped = {
    dangerous: permissions.filter(p => p.level === 'dangerous'),
    normal: permissions.filter(p => p.level === 'normal'),
    signature: permissions.filter(p => p.level === 'signature'),
  };

  const renderGroup = (title, items, color, icon) => {
    if (items.length === 0) return null;

    return (
      <div key={title} className="mb-6">
        <div className={`flex items-center gap-2 mb-4 ${color}`}>
          <span className="text-lg">{icon}</span>
          <h3 className="font-semibold">{title}</h3>
          <span className="ml-2 text-sm text-gray-500">({items.length})</span>
        </div>

        <div className="space-y-2 border-l-2 border-opacity-30 pl-4"
          style={{
            borderColor: title === 'Dangerous' ? '#ef4444' :
              title === 'Normal' ? '#3b82f6' : '#a855f7'
          }}>
          {items.map((perm, idx) => (
            <PermissionRow
              key={idx}
              permission={perm}
              showDescription={showDescriptions}
              expanded={expandedId === `${title}-${idx}`}
              onToggle={() => setExpandedId(
                expandedId === `${title}-${idx}` ? null : `${title}-${idx}`
              )}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {renderGroup('Dangerous Permissions', grouped.dangerous, 'text-red-400', '⚠️')}
      {renderGroup('Normal Permissions', grouped.normal, 'text-blue-400', '📋')}
      {renderGroup('Signature Permissions', grouped.signature, 'text-purple-400', '🔐')}

      {permissions.length === 0 && (
        <div className="text-center p-8 text-gray-400">
          No permissions found
        </div>
      )}
    </div>
  );
}

export default PermissionList;
