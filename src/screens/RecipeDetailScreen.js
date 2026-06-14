import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';

const API_URL = 'https://recipemarket-production.up.railway.app';

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipeId, recipeTitle } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ingredients');

  useEffect(() => {
    navigation.setOptions({ title: recipeTitle });
    fetch(`${API_URL}/api/recipes/${recipeId}`)
      .then(res => res.json())
      .then(data => { setRecipe(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [recipeId]);

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#D85A30" />
      <Text style={styles.loadingText}>Loading recipe...</Text>
    </View>
  );

  if (!recipe) return (
    <View style={styles.center}>
      <Text style={styles.errorText}>Recipe not found</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🍽️</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.author}>by {recipe.author_name}</Text>

        <View style={styles.metaRow}>
          {recipe.cook_time && (
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>⏱️</Text>
              <Text style={styles.metaText}>{recipe.cook_time}</Text>
            </View>
          )}
          {recipe.servings && (
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>🍴</Text>
              <Text style={styles.metaText}>{recipe.servings} servings</Text>
            </View>
          )}
          {recipe.difficulty && (
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>📊</Text>
              <Text style={styles.metaText}>{recipe.difficulty}</Text>
            </View>
          )}
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⭐</Text>
            <Text style={styles.metaText}>{recipe.avg_rating > 0 ? recipe.avg_rating : 'No ratings'}</Text>
          </View>
        </View>

        <Text style={styles.description}>{recipe.description}</Text>

        <View style={styles.freeBadge}>
          <Text style={styles.freeText}>✅ This recipe is completely free!</Text>
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'ingredients' && styles.tabBtnActive]}
            onPress={() => setActiveTab('ingredients')}
          >
            <Text style={[styles.tabText, activeTab === 'ingredients' && styles.tabTextActive]}>
              Ingredients ({recipe.ingredients?.length || 0})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, activeTab === 'steps' && styles.tabBtnActive]}
            onPress={() => setActiveTab('steps')}
          >
            <Text style={[styles.tabText, activeTab === 'steps' && styles.tabTextActive]}>
              Steps ({recipe.steps?.length || 0})
            </Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'ingredients' && (
          <View style={styles.section}>
            {recipe.ingredients?.map((ing, i) => (
              <View key={i} style={styles.ingredientRow}>
                <View style={styles.bullet} />
                <Text style={styles.ingredientText}>
                  {ing.quantity} {ing.unit} {ing.name}
                </Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'steps' && (
          <View style={styles.section}>
            {recipe.steps?.map((step, i) => (
              <View key={i} style={styles.stepCard}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{i + 1}</Text>
                </View>
                <View style={styles.stepBody}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepText}>{step.body}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.tags}>
          {recipe.tags?.map((tag, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 10, color: '#888' },
  errorText: { fontSize: 16, color: '#888' },
  hero: { height: 200, backgroundColor: '#FAECE7', alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 80 },
  body: { padding: 16 },
  title: { fontSize: 24, fontWeight: '600', color: '#222', marginBottom: 4 },
  author: { fontSize: 14, color: '#D85A30', marginBottom: 16 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fff', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 0.5, borderColor: '#eee' },
  metaIcon: { fontSize: 14 },
  metaText: { fontSize: 13, color: '#555' },
  description: { fontSize: 15, color: '#555', lineHeight: 24, marginBottom: 16 },
  freeBadge: { backgroundColor: '#EAF3DE', borderRadius: 10, padding: 12, marginBottom: 20 },
  freeText: { fontSize: 13, color: '#3B6D11', fontWeight: '500' },
  tabs: { flexDirection: 'row', marginBottom: 16, backgroundColor: '#fff', borderRadius: 12, padding: 4, borderWidth: 0.5, borderColor: '#eee' },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  tabBtnActive: { backgroundColor: '#D85A30' },
  tabText: { fontSize: 14, color: '#888', fontWeight: '500' },
  tabTextActive: { color: '#fff' },
  section: { marginBottom: 20 },
  ingredientRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 0.5, borderBottomColor: '#eee', gap: 12 },
  bullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#D85A30', flexShrink: 0 },
  ingredientText: { fontSize: 14, color: '#333', flex: 1 },
  stepCard: { flexDirection: 'row', gap: 12, marginBottom: 16, backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: '#eee' },
  stepNumber: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#FAECE7', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  stepNumberText: { fontSize: 14, fontWeight: '600', color: '#D85A30' },
  stepBody: { flex: 1 },
  stepTitle: { fontSize: 14, fontWeight: '600', color: '#222', marginBottom: 6 },
  stepText: { fontSize: 13, color: '#555', lineHeight: 20 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 30 },
  tag: { backgroundColor: '#f0f0f0', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  tagText: { fontSize: 12, color: '#666' },
});