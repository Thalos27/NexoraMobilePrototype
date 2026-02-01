import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform 
} from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { LinearGradient } from 'expo-linear-gradient'; // Common in Expo, or use react-native-linear-gradient

export function EmailVerificationPage({ email, onBack, onVerify }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef([]);

  // Timer logic
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (text, index) => {
    // Only allow numeric input
    const cleanText = text.replace(/[^0-9]/g, '');
    if (!cleanText && text !== "") return;

    const newCode = [...code];
    newCode[index] = cleanText.slice(-1); // Take only the last character
    setCode(newCode);

    // Auto-advance
    if (cleanText && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyPress = (e, index) => {
    // Handle backspace manually in RN
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const isCodeComplete = code.every(digit => digit !== "");

  const handleVerify = () => {
    if (isCodeComplete) {
      onVerify(code.join(""));
    }
  };

  const handleResend = () => {
    setResendTimer(60);
    console.log("Resending verification code...");
  };

  return (
    <LinearGradient
      colors={['#dc2626', '#991b1b', '#374151']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.content}
        >
          {/* Back Button */}
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ArrowLeft color="white" size={20} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          {/* Card-like View */}
          <View style={styles.card}>
            <Text style={styles.title}>Email Verification</Text>
            <Text style={styles.description}>
              We've sent a 6-digit code to{"\n"}
              <Text style={styles.emailText}>{email}</Text>
            </Text>

            <Text style={styles.label}>Enter Verification Code</Text>
            
            <View style={styles.codeContainer}>
              {code.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  style={styles.input}
                  keyboardType="number-pad"
                  maxLength={1}
                  value={digit}
                  onChangeText={(text) => handleChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  selectionColor="#dc2626"
                />
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.verifyButton, !isCodeComplete && styles.buttonDisabled]}
              onPress={handleVerify}
              disabled={!isCodeComplete}
            >
              <Text style={styles.verifyButtonText}>Verify</Text>
            </TouchableOpacity>

            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code?</Text>
              {resendTimer > 0 ? (
                <Text style={styles.timerText}>Resend code in {resendTimer}s</Text>
              ) : (
                <TouchableOpacity onPress={handleResend}>
                  <Text style={styles.resendLink}>Resend code</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: { color: 'white', marginLeft: 8, fontSize: 16 },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  description: { textAlign: 'center', color: '#6b7280', marginBottom: 24, lineHeight: 20 },
  emailText: { fontWeight: '600', color: '#111827' },
  label: { textAlign: 'center', marginBottom: 16, fontWeight: '500' },
  codeContainer: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 24 },
  input: {
    width: 45,
    height: 50,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    backgroundColor: '#f9fafb',
  },
  verifyButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: { backgroundColor: '#fca5a5' },
  verifyButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  resendContainer: { marginTop: 20, alignItems: 'center' },
  resendText: { color: '#6b7280', fontSize: 14 },
  timerText: { color: '#6b7280', marginTop: 8 },
  resendLink: { color: '#dc2626', fontWeight: 'bold', marginTop: 8 }
});