import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowLeft, Eye, EyeOff } from "lucide-react-native";

export function LoginPage({ role, onBack, onLogin, onForgotPassword, onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (value) => {
    if (!value) {
      setEmailError("Email is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|edu|ph|net|org|gov)$/i;
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email with @domain (.com, .edu, etc.)");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (value) => {
    if (!value) {
      setPasswordError("Password is required");
      return false;
    }
    if (value.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return false;
    }
    if (!/[A-Z]/.test(value)) {
      setPasswordError("Password must include at least 1 uppercase letter");
      return false;
    }
    if (!/[a-z]/.test(value)) {
      setPasswordError("Password must include at least 1 lowercase letter");
      return false;
    }
    if (!/[0-9]/.test(value)) {
      setPasswordError("Password must include at least 1 number");
      return false;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      setPasswordError("Password must include at least 1 special character");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const isFormValid = () => email && password && !emailError && !passwordError;

  const handleLogin = () => {
    if (isFormValid()) onLogin(email, password);
  };

  return (
    <LinearGradient
      colors={["#374151", "#dc2626"]}
      style={styles.container}
    >
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <ArrowLeft size={20} color="white" />
        <Text style={styles.backText}>Home</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.title}>
            {role === "student" ? "Student" : role === "teacher" ? "Teacher" : "Admin"} Login
          </Text>
          <Text style={styles.description}>Enter your credentials to access your account</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                validateEmail(text);
              }}
              onBlur={() => validateEmail(email)}
              placeholder="student@example.com"
              style={[styles.input, emailError && styles.errorInput]}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrapper}>
              <TextInput
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  validatePassword(text);
                }}
                onBlur={() => validatePassword(password)}
                placeholder="Enter your password"
                secureTextEntry={!showPassword}
                style={[styles.input, passwordError && styles.errorInput, { flex: 1 }]}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </TouchableOpacity>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
          </View>

          <TouchableOpacity
            onPress={handleLogin}
            disabled={!isFormValid()}
            style={[styles.loginButton, !isFormValid() && styles.disabledButton]}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onForgotPassword}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>

          {/* Only show this if the role is NOT admin */}
{role !== 'admin' && (
  <View style={styles.signupWrapper}>
    <Text>Don't have an account? </Text>
    <TouchableOpacity onPress={onSignUp}>
      <Text style={styles.signupText}>Sign up</Text>
    </TouchableOpacity>
  </View>
)}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  // Inside styles in LoginPage.jsx
backButton: { 
  flexDirection: "row", 
  alignItems: "center", 
  position: "absolute", 
  top: 50,           // Lowered slightly for status bar clearance
  left: 16,
  zIndex: 99,        // Crucial for iOS to keep it clickable
  elevation: 5,      // Crucial for Android
  padding: 10,       // Makes the hit-area larger and easier to press
},
  backText: { color: "white", marginLeft: 8, fontSize: 16 },
  card: { width: "100%", maxWidth: 400, backgroundColor: "white", borderRadius: 12, padding: 16, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8 },
  title: { fontSize: 24, fontWeight: "600", textAlign: "center", marginBottom: 4 },
  description: { fontSize: 14, color: "#6b7280", textAlign: "center", marginBottom: 16 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 14, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 6, paddingHorizontal: 12, paddingVertical: 8 },
  errorInput: { borderColor: "#dc2626" },
  errorText: { color: "#dc2626", fontSize: 12, marginTop: 2 },
  passwordWrapper: { flexDirection: "row", alignItems: "center" },
  eyeButton: { padding: 8 },
  loginButton: { backgroundColor: "#dc2626", paddingVertical: 12, borderRadius: 6, alignItems: "center", marginTop: 8 },
  loginButtonText: { color: "white", fontWeight: "600" },
  disabledButton: { opacity: 0.6 },
  forgotText: { color: "#dc2626", textAlign: "center", marginTop: 8 },
  signupWrapper: { flexDirection: "row", justifyContent: "center", marginTop: 8 },
  signupText: { color: "#dc2626", fontWeight: "600" },
});
