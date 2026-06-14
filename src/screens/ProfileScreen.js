import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';

export default function ProfileScreen() {
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
    }
  };

  const menuItems = [
    { emoji: '✏️', label: 'Edit profile' },
    { emoji: '🔖', label: 'My saved recipes' },
    { emoji: '🔔', label: 'Notifications' },
    { emoji: '🛒', label: 'Ingredient tracker' },
    { emoji: '❓', label: 'Help & Support' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </Text>
          </View>
        </View>
        <Text style={styles.name}>{user?.displayName || 'RecipeMarket Chef'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.statsRow}>
          {[['0', 'Recipes'], ['0', 'Followers'], ['0', 'Following']].map(([num, label]) => (
            <View key={label} style={styles.statItem}>
              <Text style={styles.statNum}>{num}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        {menuItems.map((item, i) => (
          <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuIcon}>
              <Text style={styles.menuEmoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪 Sign out</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>RecipeMarket · Version 1.0.0</Text>
        <Text style={styles.footerText}>Made with ❤️ for home cooks</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF7F4' },
  hero: { backgroundColor: '#C8502A', paddingTop: 40, paddingBottom: 30, alignItems: 'center' },
  avatarRing: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatar: { width: 78, height: 78, borderRadius: 39, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#fff' },
  name: { fontSize: 22, fontWeight: '700', color: '#fff', marginBottom: 4 },
  email: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 32 },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '700', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  section: { backgroundColor: '#fff', margin: 16, borderRadius: 16, borderWidth: 1, borderColor: '#EDE8E4', overflow: 'hidden' },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: '#9E8878', textTransform: 'uppercase', letterSpacing: 1, padding: 16, paddingBottom: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: '#EDE8E4' },
  menuIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#F2EDE8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  menuEmoji: { fontSize: 18 },
  menuLabel: { flex: 1, fontSize: 15, color: '#1C1008', fontWeight: '500' },
  menuArrow: { fontSize: 20, color: '#9E8878' },
  logoutBtn: { margin: 16, backgroundColor: '#FAEDED', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#F5C6C6' },
  logoutText: { fontSize: 15, color: '#C0392B', fontWeight: '600' },
  footer: { alignItems: 'center', padding: 24, gap: 4 },
  footerText: { fontSize: 12, color: '#9E8878' },
});