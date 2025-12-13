/**
 * Permission Row Component
 * Individual permission display with expand/collapse
 */

import React from 'react';

function PermissionRow({ permission, showDescription = true, expanded = false, onToggle }) {
  const getLevelColor = (level) => {
    switch (level) {
      case 'dangerous':
        return 'text-red-400 bg-red-500 bg-opacity-10 border-red-500';
      case 'normal':
        return 'text-blue-400 bg-blue-500 bg-opacity-10 border-blue-500';
      case 'signature':
        return 'text-purple-400 bg-purple-500 bg-opacity-10 border-purple-500';
      default:
        return 'text-gray-400 bg-gray-500 bg-opacity-10 border-gray-500';
    }
  };

  const getLevelEmoji = (level) => {
    switch (level) {
      case 'dangerous':
        return '⚠️';
      case 'normal':
        return '📋';
      case 'signature':
        return '🔐';
      default:
        return '❓';
    }
  };

  return (
    <div
      className="p-3 rounded-lg border border-opacity-30 cursor-pointer hover:bg-opacity-20 transition-all"
      style={{
        backgroundColor: getLevelColor(permission.level).split(' ')[1],
        borderColor: getLevelColor(permission.level).split(' ')[2].replace('border-', ''),
      }}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <span className="text-lg mt-0.5">{getLevelEmoji(permission.level)}</span>

        <div className="flex-1 min-w-0">
          <div className="font-mono text-sm truncate text-gray-300">
            {permission.name.replace('android.permission.', '')}
          </div>

          {showDescription && (
            <div className="text-xs text-gray-400 mt-1">
              {permission.description || 'No description available'}
            </div>
          )}
        </div>

        <span className="text-lg flex-shrink-0">
          {expanded ? '▼' : '▶'}
        </span>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-opacity-20 text-xs text-gray-300 space-y-1">
          <div><strong>Full permission:</strong> {permission.name}</div>
          <div><strong>Risk level:</strong> {permission.level.toUpperCase()}</div>
        </div>
      )}
    </div>
  );
}

export default PermissionRow;
