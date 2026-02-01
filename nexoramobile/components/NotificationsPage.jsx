import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { 
  Bell, BookOpen, CheckCircle2, MessageSquare, 
  AlertCircle, Award, Clock, Trash2 
} from "lucide-react-native";

export function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    { id: '1', type: 'assignment', title: 'New Assignment', description: 'React Hooks - Due in 3 days', time: '5m ago', isRead: false },
    { id: '2', type: 'grade', title: 'Grade Posted', description: 'Advanced JS quiz available', time: '1h ago', isRead: false },
    // ... other notifications
  ]);

  const [filter, setFilter] = useState('all'); // 'all' | 'unread' | 'read'

  const getIcon = (type) => {
    const props = { size: 20, color: '#666' };
    switch (type) {
      case 'assignment': return <BookOpen {...props} color="#2563eb" />;
      case 'grade': return <CheckCircle2 {...props} color="#16a34a" />;
      case 'message': return <MessageSquare {...props} color="#9333ea" />;
      case 'announcement': return <AlertCircle {...props} color="#ea580c" />;
      case 'achievement': return <Award {...props} color="#ca8a04" />;
      default: return <Bell {...props} />;
    }
  };

  const getIconBg = (type) => {
    switch (type) {
      case 'assignment': return '#dbeafe';
      case 'grade': return '#dcfce7';
      case 'message': return '#f3e8ff';
      case 'announcement': return '#ffedd5';
      case 'achievement': return '#fef9c3';
      default: return '#f3f4f6';
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.isRead;
    if (filter === 'read') return n.isRead;
    return true;
  });

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, !item.isRead && styles.unreadCard]}>
      <View style={[styles.iconContainer, { backgroundColor: getIconBg(item.type) }]}>
        {getIcon(item.type)}
      </View>
      
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={[styles.title, !item.isRead && styles.boldText]}>{item.title}</Text>
          <TouchableOpacity onPress={() => deleteNotification(item.id)}>
            <Trash2 size={16} color="#9ca3af" />
          </TouchableOpacity>
        </View>
        <Text style={styles.description}>{item.description}</Text>
        
        <View style={styles.footer}>
          <View style={styles.timeContainer}>
            <Clock size={12} color="#6b7280" />
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
          {!item.isRead && (
            <TouchableOpacity onPress={() => markAsRead(item.id)}>
              <Text style={styles.markReadText}>Mark as read</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={() => setNotifications(notifications.map(n => ({ ...n, isRead: true })))}>
          <Text style={styles.headerAction}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      {/* Segmented Filter */}
      <View style={styles.tabBar}>
        {['all', 'unread', 'read'].map((t) => (
          <TouchableOpacity 
            key={t} 
            style={[styles.tab, filter === t && styles.activeTab]}
            onPress={() => setFilter(t)}
          >
            <Text style={[styles.tabText, filter === t && styles.activeTabText]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Bell size={48} color="#e5e7eb" />
            <Text style={styles.emptyText}>No notifications found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  headerAction: { color: '#dc2626', fontSize: 14, fontWeight: '500' },
  tabBar: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 15, backgroundColor: '#f3f4f6', borderRadius: 8, padding: 4 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  activeTab: { backgroundColor: 'white', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
  tabText: { color: '#6b7280', fontSize: 13, fontWeight: '500' },
  activeTabText: { color: '#111827' },
  listPadding: { paddingHorizontal: 20, paddingBottom: 20 },
  card: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 12, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  unreadCard: { borderLeftWidth: 4, borderLeftColor: '#dc2626' },
  iconContainer: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  content: { flex: 1, marginLeft: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, color: '#111827' },
  boldText: { fontWeight: '700' },
  description: { fontSize: 14, color: '#4b5563', marginVertical: 4 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  timeContainer: { flexDirection: 'row', alignItems: 'center' },
  timeText: { fontSize: 12, color: '#6b7280', marginLeft: 4 },
  markReadText: { fontSize: 12, color: '#dc2626', fontWeight: '600' },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#9ca3af', marginTop: 10 }
});