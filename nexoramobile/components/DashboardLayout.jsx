import React, { useState } from "react";
import { View, StyleSheet, SafeAreaView, Modal, TouchableOpacity, Dimensions } from "react-native";
import { Topbar } from "./Topbar";
import { Sidebar } from "./Sidebar";
import { Menu, X } from "lucide-react-native";

const { width } = Dimensions.get('window');

export function DashboardLayout({
  role,
  userData,
  userName,
  currentPage,
  onNavigate,
  onProfile,
  onNotifications,
  onMessages,
  onLogout,
  children
}) {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  // Close sidebar and navigate
  const handleNavigation = (page) => {
    onNavigate(page);
    setIsSidebarVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. TOPBAR - Added a Menu button trigger */}
      <View style={styles.headerRow}>
        <TouchableOpacity 
          style={styles.hamburger} 
          onPress={() => setIsSidebarVisible(true)}
        >
          <Menu size={28} color="white" />
        </TouchableOpacity>
        
        <View style={styles.topbarFlex}>
          <Topbar 
            userName={userName} 
            onProfile={onProfile}
            onNotifications={onNotifications}
            onMessages={onMessages}
          />
        </View>
      </View>
      
      <View style={styles.contentContainer}>
        {/* 2. SIDEBAR - Now lives inside a Modal (Pop-up) */}
        <Modal
          visible={isSidebarVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setIsSidebarVisible(false)}
        >
          <View style={styles.modalOverlay}>
            {/* Dark area to click and close */}
            <TouchableOpacity 
              style={styles.backdrop} 
              activeOpacity={1} 
              onPress={() => setIsSidebarVisible(false)} 
            />
            
            <View style={styles.sidebarWrapper}>
               {/* Close button inside sidebar */}
               <TouchableOpacity 
                 style={styles.closeBtn} 
                 onPress={() => setIsSidebarVisible(false)}
               >
                 <X size={24} color="white" />
               </TouchableOpacity>

              <Sidebar 
                role={role}
                userData={userData}
                currentPage={currentPage}
                onNavigate={handleNavigation}
                onLogout={onLogout}
              />
            </View>
          </View>
        </Modal>

        {/* 3. MAIN CONTENT */}
        <View style={styles.main}>
          {children}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1f2937" },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    paddingLeft: 10,
  },
  hamburger: {
    padding: 10,
    zIndex: 10,
  },
  topbarFlex: {
    flex: 1,
  },
  contentContainer: { flex: 1 },
  modalOverlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sidebarWrapper: { 
    width: 280, 
    height: '100%',
    backgroundColor: '#1f2937',
    paddingTop: 40, // Space for iPhone Dynamic Island
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginRight: 20,
    marginBottom: 10,
  },
  main: { 
    flex: 1, 
    backgroundColor: "#f9fafb" 
  },
});