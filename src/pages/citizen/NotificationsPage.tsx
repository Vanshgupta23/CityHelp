import { useState } from 'react';
import { CitizenLayout } from '@/components/layout/CitizenLayout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { mockNotifications } from '@/data/mockData';
import { Bell, CheckCircle2, Info, AlertTriangle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

const iconColorMap = {
  success: 'text-accent bg-accent/10',
  info: 'text-info bg-info/10',
  warning: 'text-warning bg-warning/10',
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <CitizenLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Bell className="w-8 h-8" />
              Notifications
            </h1>
            <p className="text-muted-foreground mt-1">
              Stay updated on your reported issues
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              <Check className="w-4 h-4 mr-2" />
              Mark all as read
            </Button>
          )}
        </div>

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <div className="bg-primary/10 text-primary px-4 py-3 rounded-xl flex items-center justify-between">
            <span className="font-medium">You have {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}</span>
            <Badge variant="default">{unreadCount}</Badge>
          </div>
        )}

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.map((notification) => {
            const Icon = iconMap[notification.type];
            return (
              <div
                key={notification.id}
                className={cn(
                  'bg-card rounded-2xl p-6 border shadow-soft transition-all duration-200 hover:shadow-medium',
                  notification.read ? 'border-border/50' : 'border-primary/30 bg-primary/5'
                )}
              >
                <div className="flex gap-4">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0', iconColorMap[notification.type])}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className={cn('font-semibold text-foreground', !notification.read && 'text-primary')}>
                          {notification.title}
                        </h3>
                        <p className="text-muted-foreground mt-1">{notification.message}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm text-muted-foreground">{formatDate(notification.createdAt)}</span>
                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                        >
                          Mark as read
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <div className="bg-card rounded-2xl p-12 text-center border border-border/50">
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        )}
      </div>
    </CitizenLayout>
  );
}
