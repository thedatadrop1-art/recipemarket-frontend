import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const CUISINES = [
  { name: 'Chinese', emoji: '🥡', count: 48 },
  { name: 'Japanese', emoji: '🍱', count: 61 },
  { name: 'Mexican', emoji: '🌮', count: 55 },
  { name: 'Soul Food', emoji: '🍗', count: 34 },
  { name: 'Cajun', emoji: '🦞', count: 29 },
  { name: 'Indian', emoji: '🍛', count: 72 },
  { name: 'Italian', emoji: '🍝', count: 89 },
  { name: 'Korean', emoji: '🥩', count: 43 },
  { name: 'Caribbean', emoji: '🍲', count: 38 },
  { name: 'Thai', emoji: '🍜', count: 52 },
  { name: 'French', emoji: '🥐', count: 44 },
  { name: 'Ethiopian', emoji: '🫓', count: 22 },
  { name: 'Greek', emoji: '🥗', count: 31 },
  { name: 'Vietnamese', emoji: '🍜', count: 46 },
  { name: 'American', emoji: '🍔', count: 67 },
  { name: 'Moroccan', emoji: '🥘', count: 27 },
  { name: 'West African', emoji: '🍲', count: 24 },
  { name: 'Baking', emoji: '🍰', count: 95 },
  { name: 'Brazilian', emoji: '🥩', count: 28 },
  { name: 'Breakfast', emoji: '🥞', count: 53 },
];

export default function CuisinesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={CUISINES}
        keyExtractor={item => item.name}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.count}>{item.count} recipes</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  list: { padding: 12 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, width: '48%', borderWidth: 0.5, borderColor: '#eee', alignItems: 'center' },
  emoji: { fontSize: 32, marginBottom: 8 },
  name: { fontSize: 14, fontWeight: '500', color: '#222', marginBottom: 4, textAlign: 'center' },
  count: { fontSize: 11, color: '#D85A30', backgroundColor: '#FAECE7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
});