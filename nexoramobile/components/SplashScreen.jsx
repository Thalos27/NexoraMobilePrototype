import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
// Added ShieldCheck icon for Admin
import { GraduationCap, BookOpen, ShieldCheck } from "lucide-react-native";

const logoImage = { uri: "https://figma-alpha.s3.us-west-2.amazonaws.com/images/..." };

export function SplashScreen({ onSelectRole }) {
  return (
    <LinearGradient
      colors={["#374151", "#dc2626"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          <View style={styles.header}>
            <Image source={logoImage} style={styles.logo} />
            <Text style={styles.brandName}>Nexora</Text>
          </View>

          <View style={styles.cardsWrapper}>
            
            {/* Student Card */}
            <View style={styles.studentCard}>
              <View style={styles.iconCircle}>
                <BookOpen size={32} color="white" />
              </View>
              <Text style={styles.cardTitle}>Student</Text>
              <Text style={styles.cardDescription}>
                Access your courses, assignments, and grades
              </Text>
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => onSelectRole('student', 'login')}
              >
                <Text style={styles.primaryButtonText}>Login as Student</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.outlineButtonRed}
                onPress={() => onSelectRole('student', 'signup')}
              >
                <Text style={styles.outlineButtonTextRed}>Sign Up as Student</Text>
              </TouchableOpacity>
            </View>

            {/* Teacher Card */}
            <View style={styles.teacherCard}>
              <View style={styles.iconCircle}>
                <GraduationCap size={32} color="white" />
              </View>
              <Text style={[styles.cardTitle, { color: 'white' }]}>Teacher</Text>
              <Text style={styles.cardDescriptionGray}>
                Manage courses, create content, and track progress
              </Text>
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => onSelectRole('teacher', 'login')}
              >
                <Text style={styles.primaryButtonText}>Login as Teacher</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.outlineButtonWhite}
                onPress={() => onSelectRole('teacher', 'signup')}
              >
                <Text style={styles.outlineButtonTextWhite}>Sign Up as Teacher</Text>
              </TouchableOpacity>
            </View>

            {/* --- NEW: Admin Card --- */}
            {/* Administrator Card - No Sign Up */}
<View style={styles.adminCard}>
  <View style={[styles.iconCircle, { backgroundColor: '#111827' }]}>
    <ShieldCheck size={32} color="white" />
  </View>
  <Text style={[styles.cardTitle, { color: 'white' }]}>Administrator</Text>
  <Text style={styles.cardDescriptionGray}>
    System oversight and user management. Authorized access only.
  </Text>
  
  <TouchableOpacity 
    style={styles.primaryButton}
    onPress={() => onSelectRole('admin', 'login')}
  >
    <Text style={styles.primaryButtonText}> Admin Login</Text>
  </TouchableOpacity>
</View>

          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 40,
    gap: 10,
  },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  brandName: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  cardsWrapper: { width: '100%', gap: 20 },
  
  studentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  
  teacherCard: {
    backgroundColor: '#374151',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  // NEW: Admin Card Style (Blackish background)
  adminCard: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    marginBottom: 20, // Extra space at bottom of scroll
  },

  iconCircle: {
    width: 64,
    height: 64,
    backgroundColor: '#dc2626',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  cardDescription: { 
    textAlign: 'center', 
    color: '#6b7280', 
    marginBottom: 20, 
    fontSize: 14 
  },
  cardDescriptionGray: { 
    textAlign: 'center', 
    color: '#d1d5db', 
    marginBottom: 20, 
    fontSize: 14 
  },

  primaryButton: {
    backgroundColor: '#dc2626',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
  },
  primaryButtonText: { 
    color: 'white', 
    textAlign: 'center', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  outlineButtonRed: {
    width: '100%',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dc2626',
  },
  outlineButtonTextRed: { 
    color: '#dc2626', 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },
  outlineButtonWhite: {
    width: '100%',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'white',
  },
  outlineButtonTextWhite: { 
    color: 'white', 
    textAlign: 'center', 
    fontWeight: 'bold' 
  },
});