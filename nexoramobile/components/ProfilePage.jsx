import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { User, Camera, Eye, EyeOff, LogOut } from "lucide-react-native";

export function ProfilePage({ userData, onSave, onCancel, onLogout }) {
  const [formData, setFormData] = useState({
    firstName: userData?.firstName || "",
    middleName: userData?.middleName || "",
    lastName: userData?.lastName || "",
    profilePicture: userData?.profilePicture || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });

  // Function to trigger the Logout alert
  const handleLogoutPress = () => {
  Alert.alert("Logout", "Are you sure?", [
    { text: "Cancel" },
    { text: "Logout", onPress: onLogout } // Make sure this is 'onLogout' and matches the prop name exactly
  ]);
};

  const renderInput = (label, value, field, options = {}) => (
    <View style={styles.inputGroup} key={field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={[styles.input, options.disabled && styles.disabledInput]}
          value={value}
          onChangeText={(text) => setFormData({ ...formData, [field]: text })}
          secureTextEntry={options.isPassword && !showPass[field]}
          editable={!options.disabled}
          placeholder={options.placeholder}
          {...options.props}
        />
        {options.isPassword && (
          <TouchableOpacity 
            style={styles.eyeIcon} 
            onPress={() => setShowPass({ ...showPass, [field]: !showPass[field] })}
          >
            {showPass[field] ? <EyeOff size={20} color="#666" /> : <Eye size={20} color="#666" />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Hello, {userData?.firstName || 'User'}!</Text>
            <Text style={styles.subtitle}>Manage your account and security settings</Text>
          </View>

          {/* Profile Picture Section */}
          <View style={styles.sectionCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarCircle}>
                {formData.profilePicture ? (
                  <Image source={{ uri: formData.profilePicture }} style={styles.avatarImg} />
                ) : (
                  <User size={40} color="white" />
                )}
              </View>
              <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.7}>
                <Camera size={16} color="white" />
              </TouchableOpacity>
            </View>
            <View style={styles.avatarText}>
              <Text style={styles.boldText}>Profile Photo</Text>
              <Text style={styles.dimText}>JPG, PNG or GIF (max. 5MB)</Text>
            </View>
          </View>

          {/* Form Fields */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            {renderInput("First Name", formData.firstName, "firstName")}
            {renderInput("Middle Name (Optional)", formData.middleName, "middleName")}
            {renderInput("Last Name", formData.lastName, "lastName")}
            {renderInput("Email", userData?.email, "email", { disabled: true })}
            {renderInput("Role", userData?.role, "role", { disabled: true })}
          </View>

          {/* Password Section */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Security</Text>
            {!isChangingPassword ? (
              <TouchableOpacity 
                style={styles.outlineBtn} 
                onPress={() => setIsChangingPassword(true)}
              >
                <Text style={styles.outlineBtnText}>Change Password</Text>
              </TouchableOpacity>
            ) : (
              <View>
                {renderInput("Current Password", formData.currentPassword, "currentPassword", { isPassword: true })}
                {renderInput("New Password", formData.newPassword, "newPassword", { isPassword: true })}
                {renderInput("Confirm Password", formData.confirmPassword, "confirmPassword", { isPassword: true })}
                <TouchableOpacity onPress={() => setIsChangingPassword(false)}>
                  <Text style={styles.cancelText}>Cancel Password Change</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

         {/* Actions - Now all in one row */}
<View style={styles.actionRow}>
  <TouchableOpacity 
    style={[styles.actionBtn, styles.saveBtn]} 
    onPress={() => onSave(formData)}
  >
    <Text style={styles.saveBtnText}>Save</Text>
  </TouchableOpacity>

  <TouchableOpacity 
    style={[styles.actionBtn, styles.outlineBtn]} 
    onPress={onCancel}
  >
    <Text style={styles.outlineBtnText}>Cancel</Text>
  </TouchableOpacity>

  <TouchableOpacity 
    style={[styles.actionBtn, styles.logoutBtn]} 
    onPress={handleLogoutPress}
  >
    <LogOut size={18} color="#dc2626" />
    <Text style={styles.logoutBtnText}>Logout</Text>
  </TouchableOpacity>
</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#f9fafb" 
  },
  scrollContent: { 
    // Increased horizontal padding for slimmer screen look
    paddingHorizontal: 24, 
    // Extra bottom padding so the last button isn't touching the Home Indicator
    paddingBottom: 40, 
    paddingTop: 10 
  },
  header: { 
    marginBottom: 30, // More air between header and content
    marginTop: 10 
  },
  sectionCard: { 
    backgroundColor: "white", 
    padding: 20, 
    borderRadius: 24, // High-radius corners look better on OLED displays
    marginBottom: 20, 
    // Soft shadow for depth
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  input: { 
    flex: 1, 
    height: 56, // Taller touch targets for easier thumb access
    borderWidth: 1, 
    borderColor: "#e5e7eb", 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    fontSize: 16,
    backgroundColor: '#fbfbfb'
  },
  saveBtn: { 
    backgroundColor: "#dc2626", 
    height: 58, // Tall "Capsule" style button
    borderRadius: 18, 
    justifyContent: "center", 
    alignItems: "center" 
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8, // Adds space between buttons
    marginTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 4, // Prevents buttons from hitting screen edges
  },
  actionBtn: {
    flex: 1, // This makes all buttons exactly the same width
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  saveBtn: {
    backgroundColor: "#dc2626",
  },
  saveBtnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: 'white',
  },
  outlineBtnText: {
    color: "#374151",
    fontWeight: "500",
    fontSize: 14,
  },
  logoutBtn: {
    borderWidth: 1,
    borderColor: "#fecaca",
    backgroundColor: 'white',
  },
  logoutBtnText: {
    color: "#dc2626",
    fontWeight: "600",
    fontSize: 14,
    marginLeft: 4,
  },
  
});