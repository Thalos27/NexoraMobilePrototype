import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ArrowLeft, Eye, EyeOff } from "lucide-react-native";

export function SignUpPage({ role, onBack, onSignUp, onLogin }) {
  // --- STATE MANAGEMENT ---
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // --- VALIDATION LOGIC ---
  const validateName = (value, field) => {
    if (!value && field !== 'middleName') {
      return `${field.charAt(0).toUpperCase() + field.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
    }
    if (value && /[0-9!@#$%^&*(),.?":{}|<>]/.test(value)) {
      return "Name cannot contain numbers or special characters";
    }
    return "";
  };

  const validateEmail = (value) => {
    if (!value) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|edu|ph|net|org|gov)$/i;
    if (!emailRegex.test(value)) {
      return "Please enter a valid email (@domain .com, .edu, etc.)";
    }
    return "";
  };

  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Must be at least 8 characters";
    if (!/[A-Z]/.test(value)) return "Must include 1 uppercase letter";
    if (!/[a-z]/.test(value)) return "Must include 1 lowercase letter";
    if (!/[0-9]/.test(value)) return "Must include 1 number";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) return "Must include 1 special character";
    return "";
  };

  // --- HANDLERS ---
  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    let error = "";
    if (field === 'firstName' || field === 'middleName' || field === 'lastName') {
      error = validateName(value, field);
    } else if (field === 'email') {
      error = validateEmail(value);
    } else if (field === 'password') {
      error = validatePassword(value);
      if (formData.confirmPassword) {
        setErrors(prev => ({
          ...prev,
          confirmPassword: value !== formData.confirmPassword ? "Passwords do not match" : ""
        }));
      }
    } else if (field === 'confirmPassword') {
      error = value !== formData.password ? "Passwords do not match" : "";
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const isFormValid = () => {
    const noErrors = Object.entries(errors).every(([key, value]) => {
      if (key === 'middleName') return true;
      return value === "";
    });
    const filled = formData.firstName && formData.lastName && formData.email && formData.password && formData.confirmPassword;
    return noErrors && filled;
  };

  // --- RENDER ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          
          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <ArrowLeft size={20} color="white" />
            <Text style={styles.backButtonText}>Home</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>
                {role ? role.charAt(0).toUpperCase() + role.slice(1) : 'User'} Sign Up
              </Text>
              <Text style={styles.cardSubtitle}>Create your account to get started</Text>
            </View>

            {/* Input Fields */}
            <View style={styles.formContainer}>
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>First Name</Text>
                <TextInput
                  style={[styles.input, errors.firstName && styles.inputError]}
                  placeholder="John"
                  value={formData.firstName}
                  onChangeText={(val) => handleFieldChange('firstName', val)}
                />
                {errors.firstName ? <Text style={styles.errorText}>{errors.firstName}</Text> : null}
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Middle Name (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Michael"
                  value={formData.middleName}
                  onChangeText={(val) => handleFieldChange('middleName', val)}
                />
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Last Name</Text>
                <TextInput
                  style={[styles.input, errors.lastName && styles.inputError]}
                  placeholder="Doe"
                  value={formData.lastName}
                  onChangeText={(val) => handleFieldChange('lastName', val)}
                />
                {errors.lastName ? <Text style={styles.errorText}>{errors.lastName}</Text> : null}
              </View>

              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={[styles.input, errors.email && styles.inputError]}
                  placeholder="student@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={formData.email}
                  onChangeText={(val) => handleFieldChange('email', val)}
                />
                {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
              </View>

              {/* Password */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Password</Text>
                <View style={[styles.passwordField, errors.password && styles.inputError]}>
                  <TextInput
                    style={styles.flexInput}
                    secureTextEntry={!showPassword}
                    placeholder="Create a password"
                    value={formData.password}
                    onChangeText={(val) => handleFieldChange('password', val)}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={20} color="#6b7280" /> : <Eye size={20} color="#6b7280" />}
                  </TouchableOpacity>
                </View>
                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
              </View>

              {/* Confirm Password */}
              <View style={styles.inputWrapper}>
                <Text style={styles.label}>Re-enter Password</Text>
                <View style={[styles.passwordField, errors.confirmPassword && styles.inputError]}>
                  <TextInput
                    style={styles.flexInput}
                    secureTextEntry={!showConfirmPassword}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChangeText={(val) => handleFieldChange('confirmPassword', val)}
                  />
                  <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                    {showConfirmPassword ? <EyeOff size={20} color="#6b7280" /> : <Eye size={20} color="#6b7280" />}
                  </TouchableOpacity>
                </View>
                {errors.confirmPassword ? (
                  <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                ) : formData.confirmPassword && !errors.confirmPassword ? (
                  <Text style={styles.successText}>✓ Passwords match</Text>
                ) : null}
              </View>

              <TouchableOpacity
                style={[styles.submitButton, !isFormValid() && styles.buttonDisabled]}
                disabled={!isFormValid()}
                onPress={() => onSignUp({ ...formData, role })}
              >
                <Text style={styles.submitButtonText}>Sign Up</Text>
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Already have an account? </Text>
                <TouchableOpacity onPress={onLogin}>
                  <Text style={styles.loginLink}>Login</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#374151" },
  scrollContainer: { padding: 20, flexGrow: 1, justifyContent: "center" },
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backButtonText: { color: "white", marginLeft: 8, fontSize: 16, fontWeight: "500" },
  card: { backgroundColor: "white", borderRadius: 12, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 5 },
  cardHeader: { marginBottom: 24, alignItems: "center" },
  cardTitle: { fontSize: 24, fontWeight: "bold", color: "#111827" },
  cardSubtitle: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  formContainer: { gap: 16 },
  inputWrapper: { marginBottom: 4 },
  label: { fontSize: 14, fontWeight: "500", color: "#374151", marginBottom: 6 },
  input: { height: 48, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, paddingHorizontal: 16, fontSize: 16, color: "#111827", backgroundColor: "#fff" },
  inputError: { borderColor: "#dc2626" },
  errorText: { color: "#dc2626", fontSize: 12, marginTop: 4 },
  successText: { color: "#16a34a", fontSize: 12, marginTop: 4 },
  passwordField: { flexDirection: "row", alignItems: "center", height: 48, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, paddingHorizontal: 16 },
  flexInput: { flex: 1, height: "100%", fontSize: 16 },
  submitButton: { backgroundColor: "#dc2626", height: 50, borderRadius: 8, justifyContent: "center", alignItems: "center", marginTop: 12 },
  buttonDisabled: { backgroundColor: "#fca5a5" },
  submitButtonText: { color: "white", fontSize: 16, fontWeight: "bold" },
  footerRow: { flexDirection: "row", justifyContent: "center", marginTop: 16 },
  footerText: { color: "#4b5563" },
  loginLink: { color: "#dc2626", fontWeight: "bold" }
});