import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Search, Send, User, MoreVertical, Paperclip, ArrowLeft } from "lucide-react-native";

export function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample data from your code
  const [conversations] = useState([
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      role: "Instructor - Web Development",
      lastMessage: "Great work on your last assignment!",
      timestamp: "10:30 AM",
      unreadCount: 2,
      messages: [
        { id: "m1", sender: "Dr. Sarah Johnson", content: "Hi John, I reviewed your submission.", timestamp: "10:15 AM", isCurrentUser: false },
        { id: "m2", sender: "Dr. Sarah Johnson", content: "Great work on your last assignment!", timestamp: "10:30 AM", isCurrentUser: false },
      ],
    },
    // ... rest of your data
  ]);

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Sending:", messageText);
      setMessageText("");
    }
  };

  // --- SUB-COMPONENT: LIST ITEM ---
  const renderConversationItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.convItem} 
      onPress={() => setSelectedConversation(item)}
    >
      <View style={styles.avatar}>
        <User size={24} color="#6b7280" />
      </View>
      <View style={styles.convDetails}>
        <View style={styles.row}>
          <Text style={[styles.convName, item.unreadCount > 0 && styles.bold]}>{item.name}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text style={styles.roleText}>{item.role}</Text>
        <View style={styles.row}>
          <Text style={[styles.lastMsg, item.unreadCount > 0 && styles.unreadMsg]} numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.badge}><Text style={styles.badgeText}>{item.unreadCount}</Text></View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  // --- VIEW 1: CONVERSATION LIST ---
  if (!selectedConversation) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Messages</Text>
        </View>
        <View style={styles.searchContainer}>
          <Search size={18} color="#9ca3af" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search conversations..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <FlatList
          data={filteredConversations}
          keyExtractor={(item) => item.id}
          renderItem={renderConversationItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </SafeAreaView>
    );
  }

  // --- VIEW 2: ACTIVE CHAT AREA ---
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => setSelectedConversation(null)}>
          <ArrowLeft size={24} color="#111827" />
        </TouchableOpacity>
        <View style={styles.chatHeaderInfo}>
          <Text style={styles.chatName}>{selectedConversation.name}</Text>
          <Text style={styles.chatRole}>{selectedConversation.role}</Text>
        </View>
        <MoreVertical size={20} color="#111827" />
      </View>

      <FlatList
        data={selectedConversation.messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        renderItem={({ item }) => (
          <View style={[styles.msgWrapper, item.isCurrentUser ? styles.myMsgWrapper : styles.theirMsgWrapper]}>
            <View style={[styles.bubble, item.isCurrentUser ? styles.myBubble : styles.theirBubble]}>
              <Text style={[styles.msgText, item.isCurrentUser && styles.whiteText]}>{item.content}</Text>
            </View>
            <Text style={styles.msgTime}>{item.timestamp}</Text>
          </View>
        )}
      />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={styles.inputBar}>
          <TouchableOpacity><Paperclip size={20} color="#6b7280" /></TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={messageText}
            onChangeText={setMessageText}
            multiline
          />
          <TouchableOpacity 
            onPress={handleSendMessage} 
            disabled={!messageText.trim()}
            style={[styles.sendButton, !messageText.trim() && styles.disabledSend]}
          >
            <Send size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#f3f4f6", margin: 16, borderRadius: 8, paddingHorizontal: 10 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, height: 40 },
  separator: { height: 1, backgroundColor: "#f3f4f6", marginLeft: 70 },
  convItem: { flexDirection: "row", padding: 16, alignItems: "center" },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: "#e5e7eb", justifyContent: "center", alignItems: "center" },
  convDetails: { flex: 1, marginLeft: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  convName: { fontSize: 15, color: "#111827" },
  bold: { fontWeight: "bold" },
  timestamp: { fontSize: 12, color: "#9ca3af" },
  roleText: { fontSize: 12, color: "#6b7280", marginVertical: 2 },
  lastMsg: { fontSize: 14, color: "#6b7280", flex: 1 },
  unreadMsg: { color: "#111827", fontWeight: "500" },
  badge: { backgroundColor: "#dc2626", borderRadius: 10, minWidth: 20, height: 20, justifyContent: "center", alignItems: "center", paddingHorizontal: 4 },
  badgeText: { color: "white", fontSize: 10, fontWeight: "bold" },
  // Chat Area Styles
  chatHeader: { flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  chatHeaderInfo: { flex: 1, marginLeft: 12 },
  chatName: { fontWeight: "bold", fontSize: 16 },
  chatRole: { fontSize: 12, color: "#6b7280" },
  messageList: { padding: 16 },
  msgWrapper: { marginBottom: 16, maxWidth: "80%" },
  myMsgWrapper: { alignSelf: "flex-end" },
  theirMsgWrapper: { alignSelf: "flex-start" },
  bubble: { padding: 12, borderRadius: 16 },
  myBubble: { backgroundColor: "#dc2626", borderBottomRightRadius: 4 },
  theirBubble: { backgroundColor: "#f3f4f6", borderBottomLeftRadius: 4 },
  msgText: { fontSize: 15, color: "#1f2937" },
  whiteText: { color: "white" },
  msgTime: { fontSize: 10, color: "#9ca3af", marginTop: 4, alignSelf: "flex-end" },
  inputBar: { flexDirection: "row", alignItems: "center", padding: 12, borderTopWidth: 1, borderTopColor: "#f3f4f6" },
  input: { flex: 1, backgroundColor: "#f3f4f6", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginHorizontal: 8, maxHeight: 100 },
  sendButton: { backgroundColor: "#dc2626", width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center" },
  disabledSend: { backgroundColor: "#fca5a5" }
});