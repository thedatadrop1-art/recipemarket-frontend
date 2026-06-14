import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Linking } from 'react-native';
import { useState } from 'react';

const FAQS = [
  {
    category: "How to use the app",
    questions: [
      { q: "How do I browse recipes?", a: "Tap the Home tab at the bottom to browse all recipes. You can also tap Cuisines to filter by food type." },
      { q: "How do I save a recipe?", a: "Tap the bookmark icon on any recipe card to save it. Find all your saved recipes in your Profile tab." },
      { q: "How do I find ingredients at local stores?", a: "Open any recipe and tap 'Track ingredients'. Then tap 'Find at local stores' to see which nearby stores carry your ingredients." },
      { q: "How do I join the community?", a: "Tap the Community tab to browse threads. Tap 'New thread' to start a conversation, or tap any thread to reply." },
      { q: "How do I rate a recipe?", a: "Open any recipe and scroll to the bottom to leave a star rating. Your rating helps other cooks find the best recipes." },
    ]
  },
  {
    category: "Account issues",
    questions: [
      { q: "How do I create an account?", a: "Tap Profile then Sign up. You can register with your email, Google, or Apple account." },
      { q: "I forgot my password", a: "On the login screen tap 'Forgot password'. We'll send a reset link to your email address." },
      { q: "How do I change my username?", a: "Go to Profile → Settings → Display name. You can update your name and username there." },
      { q: "How do I delete my account?", a: "Go to Profile → Settings → scroll to the bottom → Delete account. This action is permanent and cannot be undone." },
    ]
  },
  {
    category: "Recipe requests",
    questions: [
      { q: "Can I request a specific recipe?", a: "Yes! Use the contact form below and select 'Recipe request'. Tell us what you'd like and we'll do our best to add it." },
      { q: "How do I add my own recipe?", a: "Tap Profile → My recipes → Add new recipe. Fill in the details, ingredients, and steps then tap Publish." },
      { q: "Are all recipes really free?", a: "Yes! Every single recipe on RecipeMarket is completely free. No hidden fees, no paywalls." },
    ]
  },
  {
    category: "Report a bug",
    questions: [
      { q: "The app is crashing", a: "Try closing and reopening the app. If it keeps crashing, use the contact form below and describe what you were doing when it crashed." },
      { q: "A recipe has wrong information", a: "Use the contact form and select 'Report a bug'. Include the recipe name and what information looks incorrect." },
      { q: "The ingredient tracker isn't working", a: "Make sure you've allowed location access. If it still doesn't work, contact us with your device type and what error you see." },
    ]
  },
];

export default function SupportScreen() {
  const [openFaq, setOpenFaq] = useState(null);
  const [openCategory, setOpenCategory] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('How to use the app');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const topics = ['How to use the app', 'Report a bug', 'Account issues', 'Recipe request', 'Other'];

  const handleSubmit = () => {
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>🍽️</Text>
        <Text style={styles.headerTitle}>RecipeMarket Support</Text>
        <Text style={styles.headerSub}>We're here to help!</Text>
      </View>

      <View style={styles.contactBar}>
        <TouchableOpacity
          style={styles.contactBtn}
          onPress={() => Linking.openURL('mailto:support@recipemarket.app')}
        >
          <Text style={styles.contactBtnText}>📧 Email us directly</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Frequently asked questions</Text>
        <View style={styles.categoryTabs}>
          {FAQS.map((cat, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.categoryTab, openCategory === i && styles.categoryTabActive]}
              onPress={() => { setOpenCategory(i); setOpenFaq(null); }}
            >
              <Text style={[styles.categoryTabText, openCategory === i && styles.categoryTabTextActive]}>
                {cat.category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {FAQS[openCategory].questions.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.faqItem}
            onPress={() => setOpenFaq(openFaq === i ? null : i)}
          >
            <View style={styles.faqQuestion}>
              <Text style={styles.faqQuestionText}>{item.q}</Text>
              <Text style={styles.faqArrow}>{openFaq === i ? '▲' : '▼'}</Text>
            </View>
            {openFaq === i && (
              <Text style={styles.faqAnswer}>{item.a}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact us</Text>
        <Text style={styles.sectionSub}>Can't find your answer? Send us a message and we'll get back to you within 24 hours.</Text>

        {submitted ? (
          <View style={styles.successBox}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successTitle}>Message sent!</Text>
            <Text style={styles.successSub}>We'll get back to you within 24 hours at {email}</Text>
            <TouchableOpacity style={styles.resetBtn} onPress={() => { setSubmitted(false); setName(''); setEmail(''); setMessage(''); }}>
              <Text style={styles.resetBtnText}>Send another message</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.form}>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Your name</Text>
              <TextInput style={styles.input} placeholder="e.g. Mason" value={name} onChangeText={setName} placeholderTextColor="#aaa" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Email address</Text>
              <TextInput style={styles.input} placeholder="e.g. mason@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#aaa" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Topic</Text>
              <View style={styles.topicRow}>
                {topics.map((t, i) => (
                  <TouchableOpacity key={i} style={[styles.topicBtn, topic === t && styles.topicBtnActive]} onPress={() => setTopic(t)}>
                    <Text style={[styles.topicBtnText, topic === t && styles.topicBtnTextActive]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Message</Text>
              <TextInput style={[styles.input, styles.textarea]} placeholder="Describe your issue or question..." value={message} onChangeText={setMessage} multiline numberOfLines={5} textAlignVertical="top" placeholderTextColor="#aaa" />
            </View>
            <TouchableOpacity style={[styles.submitBtn, (!name || !email || !message) && styles.submitBtnDisabled]} onPress={handleSubmit} disabled={!name || !email || !message}>
              <Text style={styles.submitBtnText}>Send message</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>RecipeMarket · support@recipemarket.app</Text>
        <Text style={styles.footerText}>Response time: within 24 hours</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: { backgroundColor: '#D85A30', padding: 30, alignItems: 'center' },
  headerEmoji: { fontSize: 40, marginBottom: 8 },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 4 },
  headerSub: { fontSize: 14, color: '#FAECE7' },
  contactBar: { padding: 16 },
  contactBtn: { backgroundColor: '#fff', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 0.5, borderColor: '#D85A30' },
  contactBtnText: { fontSize: 14, color: '#D85A30', fontWeight: '500' },
  section: { backgroundColor: '#fff', margin: 12, borderRadius: 16, padding: 16, borderWidth: 0.5, borderColor: '#eee' },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#222', marginBottom: 4 },
  sectionSub: { fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 20 },
  categoryTabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  categoryTab: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f5f5f5', borderWidth: 0.5, borderColor: '#eee' },
  categoryTabActive: { backgroundColor: '#FAECE7', borderColor: '#F5C4B3' },
  categoryTabText: { fontSize: 12, color: '#888' },
  categoryTabTextActive: { color: '#993C1D', fontWeight: '500' },
  faqItem: { borderBottomWidth: 0.5, borderBottomColor: '#eee', paddingVertical: 12 },
  faqQuestion: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestionText: { fontSize: 14, fontWeight: '500', color: '#222', flex: 1, paddingRight: 10 },
  faqArrow: { fontSize: 12, color: '#D85A30' },
  faqAnswer: { fontSize: 13, color: '#666', lineHeight: 20, marginTop: 8, paddingLeft: 4 },
  form: {},
  formGroup: { marginBottom: 16 },
  formLabel: { fontSize: 13, color: '#555', fontWeight: '500', marginBottom: 6 },
  input: { backgroundColor: '#f9f9f9', borderRadius: 10, padding: 12, fontSize: 14, color: '#222', borderWidth: 0.5, borderColor: '#ddd' },
  textarea: { height: 120 },
  topicRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  topicBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f5f5f5', borderWidth: 0.5, borderColor: '#eee' },
  topicBtnActive: { backgroundColor: '#FAECE7', borderColor: '#F5C4B3' },
  topicBtnText: { fontSize: 12, color: '#888' },
  topicBtnTextActive: { color: '#993C1D', fontWeight: '500' },
  submitBtn: { backgroundColor: '#D85A30', borderRadius: 12, padding: 15, alignItems: 'center' },
  submitBtnDisabled: { backgroundColor: '#f0a080' },
  submitBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  successBox: { alignItems: 'center', padding: 20 },
  successEmoji: { fontSize: 48, marginBottom: 12 },
  successTitle: { fontSize: 20, fontWeight: '600', color: '#222', marginBottom: 6 },
  successSub: { fontSize: 13, color: '#888', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  resetBtn: { backgroundColor: '#f5f5f5', borderRadius: 10, padding: 12, paddingHorizontal: 20 },
  resetBtnText: { fontSize: 13, color: '#555' },
  footer: { padding: 20, alignItems: 'center', gap: 4 },
  footerText: { fontSize: 12, color: '#aaa' },
});