import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import Toast from 'react-native-toast-message';

// Components
import { SplashScreen } from './components/SplashScreen';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignupPage'; // Fixed import path from previous error
import { EmailVerificationPage } from './components/EmailVerificationPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { DashboardLayout } from './components/DashboardLayout';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { ProfilePage } from './components/ProfilePage';
import { NotificationsPage } from './components/NotificationsPage';
import { MessagesPage } from './components/MessagesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('splash');
  const [selectedRole, setSelectedRole] = useState('student');
  const [user, setUser] = useState(null);
  const [tempEmail, setTempEmail] = useState('');
  const [tempSignUpData, setTempSignUpData] = useState(null);

  // --- 1. DYNAMIC USER DATABASE ---
  const [allUsers, setAllUsers] = useState({
    student: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@student.edu',
      role: 'student',
    },
    teacher: {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@teacher.edu',
      role: 'teacher',
    },
    admin: {
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@nexora.edu',
      role: 'admin',
    },
  });

  // Handlers
  const handleRoleSelection = (role, action) => {
    setSelectedRole(role);
    setCurrentPage(action);
  };

  const handleLogin = (email, password) => {
    const MASTER_ADMIN_EMAIL = "admin@nexora.edu";
    const MASTER_ADMIN_PASS = "NexoraAdmin2026!";

    // Logic for Admin Role
    if (selectedRole === 'admin') {
      if (email === MASTER_ADMIN_EMAIL && password === MASTER_ADMIN_PASS) {
        setUser(allUsers.admin);
        setCurrentPage('dashboard');
        return;
      } else {
        Alert.alert("Access Denied", "Invalid Administrator Credentials");
        return;
      }
    } 

    // Logic for Students and Teachers
    // First, check if a user with this email exists in our state
    const foundUser = allUsers[email];
    
    if (foundUser) {
        setUser(foundUser);
    } else {
        // Bypass for testing: use the role's default mock data
        setUser(allUsers[selectedRole]);
    }
    setCurrentPage('dashboard');
  };

  const handleSignUp = (data) => {
    setTempEmail(data.email);
    setTempSignUpData(data);
    setCurrentPage('emailVerification');
    Toast.show({ type: 'success', text1: 'Verification code sent!' });
  };

  const handleEmailVerification = (code) => {
    if (tempSignUpData) {
      const newUser = {
        firstName: tempSignUpData.firstName,
        middleName: tempSignUpData.middleName || '',
        lastName: tempSignUpData.lastName,
        email: tempSignUpData.email,
        role: tempSignUpData.role,
      };

      // --- 2. THE FIX: ADD NEW USER TO DATABASE ---
      setAllUsers(prev => ({
        ...prev,
        [newUser.email]: newUser
      }));

      // Log them in immediately so the dashboard sees the new name
      setUser(newUser);
      setCurrentPage('dashboard'); 
      
      Toast.show({ type: 'success', text1: 'Account created successfully!' });
      setTempSignUpData(null);
      setTempEmail('');
    }
  };

  const handlePasswordReset = (email, code, newPassword) => {
    setCurrentPage('login');
    Toast.show({ type: 'success', text1: 'Password reset successfully!' });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login'); 
    Toast.show({ type: 'info', text1: 'Logged out successfully' });
  };

  const handleProfileSave = (data) => {
    if (user) {
      const updatedUser = {
        ...user,
        firstName: data.firstName,
        middleName: data.middleName,
        lastName: data.lastName,
        profilePicture: data.profilePicture,
      };
      setUser(updatedUser);
      // Update database too so it stays updated
      setAllUsers(prev => ({ ...prev, [user.email]: updatedUser }));
      setCurrentPage('dashboard');
      Toast.show({ type: 'success', text1: 'Profile updated!' });
    }
  };

  const handleNavigation = (page) => setCurrentPage(page);

  const renderDashboardContent = () => {
  if (!user) return null;

  // Handle the main Dashboard views
  if (currentPage === 'dashboard') {
    switch (user.role) {
      case 'student': return <StudentDashboard user={user} />;
      case 'teacher': return <TeacherDashboard user={user} />;
      case 'admin': return <AdminDashboard user={user} />;
      default: return <StudentDashboard user={user} />;
    }
  }

  // Handle secondary pages inside the DashboardLayout
  if (currentPage === 'notifications') {
    return <NotificationsPage user={user} onBack={() => setCurrentPage('dashboard')} />;
  }

  if (currentPage === 'messages') {
    return <MessagesPage user={user} onBack={() => setCurrentPage('dashboard')} />;
  }

  // Placeholder for any other pages
  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderTitle}>{currentPage}</Text>
      <Text style={styles.placeholderText}>This page is under development.</Text>
    </View>
  );
};
  const renderPage = () => {
    switch (currentPage) {
      case 'splash':
        return <SplashScreen onSelectRole={handleRoleSelection} />;
      case 'login':
        return (
          <LoginPage
            role={selectedRole}
            onBack={() => setCurrentPage('splash')}
            onLogin={handleLogin}
            onForgotPassword={() => setCurrentPage('forgotPassword')}
            onSignUp={() => setCurrentPage('signup')}
          />
        );
      case 'signup':
        return (
          <SignUpPage
            role={selectedRole}
            onBack={() => setCurrentPage('login')}
            onSignUp={handleSignUp}
            onLogin={() => setCurrentPage('login')}
          />
        );
      case 'emailVerification':
        return (
          <EmailVerificationPage
            email={tempEmail}
            onBack={() => setCurrentPage('signup')}
            onVerify={handleEmailVerification}
          />
        );
      case 'forgotPassword':
        return (
          <ForgotPasswordPage
            onBack={() => setCurrentPage('login')}
            onReset={handlePasswordReset}
          />
        );

      // --- CLEANED UP DASHBOARD & PROFILE LOGIC ---
      case 'profile':
      case 'notifications':
      case 'messages':
      case 'dashboard':
      default:
        if (!user) return <LoginPage role={selectedRole} onLogin={handleLogin} />;

        // Decide what goes inside the DashboardLayout
        let content;
        if (currentPage === 'profile') {
          content = (
            <ProfilePage
              userData={user}
              onSave={handleProfileSave}
              onCancel={() => setCurrentPage('dashboard')}
              onLogout={handleLogout} // This powers the button inside ProfilePage
            />
          );
        } else {
          content = renderDashboardContent();
        }

        return (
          <DashboardLayout
            role={user.role}
            userData={user}
            userName={`${user.firstName} ${user.lastName}`}
            currentPage={currentPage}
            onNavigate={handleNavigation}
            onLogout={handleLogout} // This powers the Sidebar logout
            onProfile={() => setCurrentPage('profile')}
            onNotifications={() => setCurrentPage('notifications')}
            onMessages={() => setCurrentPage('messages')}
          >
            {content}
          </DashboardLayout>
        );
    }
  };

  return (
    // SafeAreaView ensures content stays below the Dynamic Island 
    // and above the Home Indicator swipe bar
<SafeAreaView style={{ flex: 1, backgroundColor: "#1f2937" }}>      <View style={styles.innerContainer}>
        {renderPage()}
      </View>
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', // Clean OLED white
  },
  innerContainer: {
    flex: 1,
    // Horizontal padding keeps content away from the slim screen edges
    paddingHorizontal: 4, 
  },
  placeholderContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 24 
  },
  placeholderTitle: { 
    fontSize: 26, 
    fontWeight: '700', 
    color: '#111827', 
    marginBottom: 12,
    letterSpacing: -0.5 // Tighter tracking for a modern iOS feel
  },
  placeholderText: { 
    fontSize: 17, // Standard iOS body size
    color: '#6b7280', 
    textAlign: 'center',
    lineHeight: 24
  },
});