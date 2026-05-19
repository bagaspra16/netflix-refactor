import { motion, AnimatePresence } from "motion/react";
import { Bell, X, Sparkles, TrendingUp, Clock } from "lucide-react";
import { useState } from "react";
import { Poster } from "./Poster";

interface Notification {
  id: string;
  type: "new" | "recommendation" | "reminder";
  title: string;
  message: string;
  imageUrl?: string;
  time: string;
  isRead: boolean;
}

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "new",
      title: "New Episode Available",
      message: "Stranger Things S5 E1 is now available",
      imageUrl: "https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?w=100",
      time: "2m ago",
      isRead: false
    },
    {
      id: "2",
      type: "recommendation",
      title: "Top Pick for You",
      message: "Based on your taste community, we think you'll love 'Dark'",
      imageUrl: "https://images.unsplash.com/photo-1570882004527-319ba653f4d6?w=100",
      time: "1h ago",
      isRead: false
    },
    {
      id: "3",
      type: "reminder",
      title: "Continue Watching",
      message: "You're 15 minutes into 'Breaking Bad' S2 E4",
      imageUrl: "https://images.unsplash.com/photo-1751935223137-55bc9f26f0e2?w=100",
      time: "3h ago",
      isRead: true
    },
    {
      id: "4",
      type: "recommendation",
      title: "Trending in Your Community",
      message: "Money Heist is gaining popularity among Stranger Things fans",
      imageUrl: "https://images.unsplash.com/photo-1650631044011-0dd46c2dde54?w=100",
      time: "5h ago",
      isRead: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "new":
        return <Sparkles className="w-4 h-4 text-yellow-500" />;
      case "recommendation":
        return <TrendingUp className="w-4 h-4 text-blue-500" />;
      case "reminder":
        return <Clock className="w-4 h-4 text-green-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative hover:text-gray-300 transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full text-[10px] flex items-center justify-center font-semibold">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full right-0 mt-4 w-96 bg-black/95 border border-white/20 rounded-md overflow-hidden backdrop-blur-lg z-50"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h3 className="text-white font-semibold">Notifications</h3>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs text-blue-500 hover:text-blue-400"
                    >
                      Mark all as read
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="max-h-[500px] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-gray-400">
                    <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No notifications</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() => markAsRead(notification.id)}
                      className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${
                        !notification.isRead ? "bg-white/10" : ""
                      }`}
                    >
                      <div className="flex gap-3">
                        {notification.imageUrl && (
                          <Poster
                            src={notification.imageUrl}
                            alt={notification.title}
                            title={notification.title}
                            className="w-16 h-16 rounded flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-2 mb-1">
                            {getIcon(notification.type)}
                            <h4 className="text-white text-sm font-semibold flex-1">
                              {notification.title}
                            </h4>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1" />
                            )}
                          </div>
                          <p className="text-gray-300 text-xs mb-1">
                            {notification.message}
                          </p>
                          <span className="text-gray-500 text-xs">
                            {notification.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-white/10 text-center">
                <button className="text-sm text-blue-500 hover:text-blue-400">
                  View All Notifications
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
