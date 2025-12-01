'use client';

interface Notification {
  id: string;
  type: 'order' | 'viewer' | 'stock' | 'featured';
  message: string;
  timestamp: Date;
  read: boolean;
}

interface NotificationsListProps {
  notifications: Notification[];
  onMarkAsRead?: (id: string) => void;
}

export default function NotificationsList({ notifications, onMarkAsRead }: NotificationsListProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return '🛍️';
      case 'viewer':
        return '👤';
      case 'stock':
        return '⚠️';
      case 'featured':
        return '⭐';
      default:
        return '📢';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'order':
        return 'text-green-600 dark:text-green-400';
      case 'viewer':
        return 'text-blue-600 dark:text-blue-400';
      case 'stock':
        return 'text-orange-600 dark:text-orange-400';
      case 'featured':
        return 'text-purple-600 dark:text-purple-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Notifications
        </h3>
      </div>

      <div className="divide-y divide-gray-200 dark:divide-gray-700 max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            No notifications
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <span className={`text-2xl ${getTypeColor(notification.type)}`}>
                  {getIcon(notification.type)}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(notification.timestamp).toLocaleString('fr-FR')}
                  </p>
                </div>
                {!notification.read && onMarkAsRead && (
                  <button
                    onClick={() => onMarkAsRead(notification.id)}
                    className="flex-shrink-0 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
