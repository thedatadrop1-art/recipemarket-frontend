import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, ScrollView } from 'react-native';
import { useState } from 'react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export default function LoginScreen({ onLogin }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    if (isSignUp && !name) { setError('Please enter your name'); return; }
    setLoading(true);
    setError('');
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin();
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') setError('Email already in use. Try logging in.');
      else if (err.code === 'auth/weak-password') setError('Password must be at least 6 characters.');
      else if (err.code === 'auth/invalid-credential') setError('Wrong email or password.');
      else if (err.code === 'auth/invalid-email') setError('Please enter a valid email.');
      else setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🍽️</Text>
        </View>
        <Text style={styles.appName}>RecipeMarket</Text>
        <Text style={styles.tagline}>Premium recipes. Free forever.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{isSignUp ? 'Create your account' : 'Welcome back'}</Text>
        <Text style={styles.cardSub}>{isSignUp ? 'Join thousands of home cooks' : 'Sign in to continue cooking'}</Text>

        {isSignUp && (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Mason"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#9E8878"
            />
          </View>
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email address</Text>
          <TextInput
            style={styles.input}
            placeholder="your@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#9E8878"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="At least 6 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#9E8878"
          />
        </View>

        {error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitBtnText}>
              {isSignUp ? 'Create account →' : 'Sign in →'}
            </Text>
          )}
        </TouchableOpacity>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity
          style={styles.switchBtn}
          onPress={() => { setIsSignUp(!isSignUp); setError(''); }}
        >
          <Text style={styles.switchText}>
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <Text style={styles.switchTextBold}>{isSignUp ? 'Sign in' : 'Sign up free'}</Text>
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <View style={styles.featureRow}>
          {[['🍽️', '500+\nRecipes'], ['🌍', '24\nCuisines'], ['💬', 'Live\nCommunity']].map(([emoji, label]) => (
            <View key={label} style={styles.feature}>
              <Text style={styles.featureEmoji}>{emoji}</Text>
              <Text style={styles.featureLabel}>{label}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.footerText}>🔒 Secure · Free forever · No credit card needed</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F4' },
  content: { flexGrow: 1, paddingBottom: 30 },
  hero: { backgroundColor: '#C8502A', paddingTop: 60, paddingBottom: 40, alignItems: 'center' },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  logoEmoji: { fontSize: 40 },
  appName: { fontSize: 32, fontWeight: '700', color: '#fff', marginBottom: 6 },
  tagline: { fontSize: 15, color: 'rgba(255,255,255,0.85)' },
  card: { backgroundColor: '#fff', margin: 16, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: '#EDE8E4' },
  cardTitle: { fontSize: 22, fontWeight: '700', color: '#1C1008', marginBottom: 4 },
  cardSub: { fontSize: 14, color: '#9E8878', marginBottom: 24 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#6B5744', marginBottom: 6 },
  input: { backgroundColor: '#F2EDE8', borderRadius: 12, padding: 13, fontSize: 15, color: '#1C1008', borderWidth: 1, borderColor: '#DDD5CC' },
  errorBox: { backgroundColor: '#FAEDED', borderRadius: 12, padding: 12, marginBottom: 12 },
  errorText: { fontSize: 13, color: '#C0392B' },
  submitBtn: { backgroundColor: '#C8502A', borderRadius: 12, padding: 15, alignItems: 'center', marginBottom: 16 },
  submitBtnDisabled: { backgroundColor: '#E8724A' },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#DDD5CC' },
  dividerText: { fontSize: 13, color: '#9E8878' },
  switchBtn: { alignItems: 'center' },
  switchText: { fontSize: 14, color: '#6B5744' },
  switchTextBold: { color: '#C8502A', fontWeight: '700' },
  footer: { padding: 20, alignItems: 'center' },
  featureRow: { flexDirection: 'row', gap: 32, marginBottom: 16 },
  feature: { alignItems: 'center', gap: 4 },
  featureEmoji: { fontSize: 24 },
  featureLabel: { fontSize: 12, color: '#9E8878', textAlign: 'center', lineHeight: 16 },
  footerText: { fontSize: 12, color: '#9E8878' },
});