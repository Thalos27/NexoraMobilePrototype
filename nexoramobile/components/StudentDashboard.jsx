import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { BookOpen, FileText, Clock, Award, ChevronRight } from "lucide-react-native";

export function StudentDashboard() {
  const courses = [
    { id: 1, name: "Introduction to Computer Science", progress: 0.75 },
    { id: 2, name: "Data Structures and Algorithms", progress: 0.60 },
    { id: 3, name: "Web Development Fundamentals", progress: 0.90 },
    { id: 4, name: "Database Management Systems", progress: 0.45 },
  ];

  const upcomingDeadlines = [
    { id: 1, title: "CS101 - Assignment 3", dueDate: "Jan 30, 2026", type: "Assignment" },
    { id: 2, title: "DSA - Quiz 2", dueDate: "Feb 1, 2026", type: "Quiz" },
    { id: 3, title: "Web Dev - Final Project", dueDate: "Feb 5, 2026", type: "Project" },
  ];

  const announcements = [
    { id: 1, title: "Midterm Exam Schedule Released", date: "Jan 27, 2026", course: "All Courses" },
    { id: 2, title: "New Learning Materials Available", date: "Jan 26, 2026", course: "Web Development" },
    { id: 3, title: "Office Hours This Week", date: "Jan 25, 2026", course: "Data Structures" },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Welcome Section */}
        <View style={styles.section}>
          <Text style={styles.welcomeTitle}>Welcome back, Student!</Text>
          <Text style={styles.welcomeSubtitle}>Here's what's happening today.</Text>
        </View>

        {/* Stats Row (Horizontal Scroll for Mobile) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsRow}>
          <StatCard title="Enrolled" value="4" sub="Active" Icon={BookOpen} />
          <StatCard title="Pending" value="7" sub="Due soon" Icon={FileText} />
          <StatCard title="Study Hours" value="24.5" sub="This week" Icon={Clock} />
          <StatCard title="Certificates" value="3" sub="Earned" Icon={Award} />
        </ScrollView>

        {/* Course Progress Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Course Progress</Text>
          {courses.map((course) => (
            <View key={course.id} style={styles.progressItem}>
              <View style={styles.progressLabelRow}>
                <Text style={styles.courseName}>{course.name}</Text>
                <Text style={styles.progressPercent}>{Math.round(course.progress * 100)}%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${course.progress * 100}%` }]} />
              </View>
            </View>
          ))}
        </View>

        {/* Upcoming Deadlines */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upcoming Deadlines</Text>
          {upcomingDeadlines.map((deadline) => (
            <TouchableOpacity key={deadline.id} style={styles.deadlineItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.deadlineText}>{deadline.title}</Text>
                <Text style={styles.deadlineSubtext}>{deadline.type}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.dateText}>{deadline.dueDate}</Text>
                <ChevronRight size={16} color="#dc2626" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Announcements */}
        <View style={[styles.card, { marginBottom: 40 }]}>
          <Text style={styles.cardTitle}>Announcements</Text>
          {announcements.map((item) => (
            <View key={item.id} style={styles.announcementItem}>
              <Text style={styles.announcementTitle}>{item.title}</Text>
              <Text style={styles.announcementSub}>{item.course} • {item.date}</Text>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// Sub-component for Stats
function StatCard({ title, value, sub, Icon }) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statHeader}>
        <Text style={styles.statTitle}>{title}</Text>
        <Icon size={16} color="#6b7280" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9fafb" },
  container: { flex: 1, padding: 16 },
  section: { marginBottom: 20 },
  welcomeTitle: { fontSize: 24, fontWeight: "bold", color: "#111827" },
  welcomeSubtitle: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  
  statsRow: { paddingRight: 32, gap: 12, marginBottom: 20 },
  statCard: { backgroundColor: "white", padding: 16, borderRadius: 12, width: 140, borderWidth: 1, borderColor: "#e5e7eb" },
  statHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  statTitle: { fontSize: 12, color: "#6b7280", fontWeight: "600" },
  statValue: { fontSize: 20, fontWeight: "bold", color: "#111827" },
  statSub: { fontSize: 10, color: "#9ca3af", marginTop: 2 },

  card: { backgroundColor: "white", borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: "#e5e7eb" },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#111827", marginBottom: 16 },
  
  progressItem: { marginBottom: 16 },
  progressLabelRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  courseName: { fontSize: 14, fontWeight: "500", color: "#374151", flex: 1, marginRight: 8 },
  progressPercent: { fontSize: 12, color: "#6b7280" },
  progressBarBg: { height: 8, backgroundColor: "#f3f4f6", borderRadius: 4, overflow: "hidden" },
  progressBarFill: { height: "100%", backgroundColor: "#dc2626" },

  deadlineItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  deadlineText: { fontSize: 14, fontWeight: "600", color: "#111827" },
  deadlineSubtext: { fontSize: 12, color: "#6b7280" },
  dateText: { fontSize: 12, color: "#dc2626", fontWeight: "bold", marginBottom: 4 },

  announcementItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  announcementTitle: { fontSize: 14, fontWeight: "500", color: "#374151" },
  announcementSub: { fontSize: 12, color: "#9ca3af", marginTop: 2 },
});