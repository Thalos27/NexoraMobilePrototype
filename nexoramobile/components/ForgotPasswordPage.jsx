import React, { useState, useRef } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  KeyboardAvoidingView, 
  Platform 
} from "react-native";
import { ArrowLeft, Eye, EyeOff } from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient';

export function ForgotPasswordPage({ onBack, onReset }) {
  const [step, setStep] = useState('email'); // 'email' | 'verify'
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const inputRefs = useRef([]);

  // Validations (Keep logic same as web)
  const validateEmail = (value) => {
    if (!value) {
      setEmailError("Email is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.(com|edu|ph|net|org|gov)$/i;
    if (!emailRegex.test(value)) {
      setEmailError("Please enter a valid email");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (value) => {
    if (value.length < 8) {
      setPasswordError("Min 8 characters required");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleCodeChange = (text, index) => {
    const cleanText = text.replace(/[^0-9]/g, '');
    const newCode = [...code];
    newCode[index] = cleanText.slice(-1);
    setCode(newCode);

    if (cleanText && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleSendCode = () => {
    if (validateEmail(email)) {
      setStep('verify');
    }
  };

  const isCodeComplete = code.every(digit => digit !== "");
  const isPasswordValid = !passwordError && newPassword && !confirmPasswordError && confirmPassword;

  return (
    <LinearGradient colors={['#dc2626', '#991b1b', '#374151']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"} 
          style={{ flex: 1 }}
        >
          <ScrollView contentContainerStyle={styles.scrollContent}>
            
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <ArrowLeft color="white" size={20} />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>

            <View style={styles.card}>
              <Text style={styles.title}>Reset Password</Text>
              <Text style={styles.description}>
                {step === 'email' 
                  ? "Enter your email to receive a verification code" 
                  : "Enter the code and create a new password"}
              </Text>

              {step === 'email' ? (
                <View style={styles.section}>
                  <Text style={styles.label}>Email</Text>
                  <TextInput
                    style={[styles.input, emailError ? styles.inputError : null]}
                    placeholder="student@example.com"
                    value={email}
                    onChangeText={(val) => { setEmail(val); validateEmail(val); }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
                  
                  <TouchableOpacity 
                    style={[styles.button, !email && styles.buttonDisabled]} 
                    onPress={handleSendCode}
                  >
                    <Text style={styles.buttonText}>Send Verification Code</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.section}>
                  <View style={styles.codeRow}>
                    {code.map((digit, index) => (
                      <TextInput
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        style={styles.codeInput}
                        keyboardType="number-pad"
                        maxLength={1}
                        value={digit}
                        onChangeText={(text) => handleCodeChange(text, index)}
                      />
                    ))}
                  </View>

                  <View style={styles.passwordSection}>
                    <Text style={styles.label}>New Password</Text>
                    <View style={styles.passwordInputContainer}>
                      <TextInput
                        style={styles.flexInput}
                        secureTextEntry={!showNewPassword}
                        value={newPassword}
                        onChangeText={(val) => { setNewPassword(val); validatePassword(val); }}
                      />
                      <TouchableOpacity onPress={() => setShowNewPassword(!showNewPassword)}>
                        {showNewPassword ? <EyeOff size={20} color="gray" /> : <Eye size={20} color="gray" />}
                      </TouchableOpacity>
                    </View>
                    {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

                    <Text style={[styles.label, { marginTop: 15 }]}>Confirm Password</Text>
                    <View style={styles.passwordInputContainer}>
                      <TextInput
                        style={styles.flexInput}
                        secureTextEntry={!showConfirmPassword}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                      />
                      <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                        {showConfirmPassword ? <EyeOff size={20} color="gray" /> : <Eye size={20} color="gray" />}
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={[styles.button, (!isCodeComplete || !isPasswordValid) && styles.buttonDisabled]} 
                    onPress={() => onReset(email, code.join(""), newPassword)}
                  >
                    <Text style={styles.buttonText}>Reset Password</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center", padding: 20 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  backText: { color: 'white', marginLeft: 8, fontSize: 16 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 24, elevation: 5 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  description: { textAlign: 'center', color: '#666', marginVertical: 10 },
  section: { marginTop: 20 },
  label: { fontWeight: '600', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16 },
  inputError: { borderColor: '#dc2626' },
  errorText: { color: '#dc2626', fontSize: 12, marginTop: 4 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  codeInput: { width: 40, height: 50, borderWidth: 1, borderColor: '#ddd', textAlign: 'center', fontSize: 20, borderRadius: 8 },
  passwordInputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 12 },
  flexInput: { flex: 1, paddingVertical: 12, fontSize: 16 },
  button: { backgroundColor: '#dc2626', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonDisabled: { backgroundColor: '#fca5a5' },
  buttonText: { color: 'white', fontWeight: 'bold' }
});