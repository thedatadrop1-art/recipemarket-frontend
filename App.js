import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, ActivityIndicator, View } from 'react-native';
import { useState, useEffect } from 'react';
import { auth } from './src/services/firebase';
import { onAuthStateChanged } from 'firebase/auth';

import BrowseScreen from './src/screens/BrowseScreen';
import CuisinesScreen from './src/screens/CuisinesScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import SupportScreen from './src/screens/SupportScreen';
import LoginScreen from './src/screens/LoginScreen';
import IngredientTrackerScreen from './src/screens/IngredientTrackerScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{
      headerStyle: { backgroundColor: '#fff' },
      headerTintColor: '#C8502A',
      headerTitleStyle: { fontWeight: 'bold' },
    }}>
      <Stack.Screen name="Browse" component={BrowseScreen} options={{ title: '🍽️ RecipeMarket' }} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
    </Stack.Navigator>
  );
}

function MainApp() {
  return (
    <Tab.Navigator screenOptions={{
      tabBarActiveTintColor: '#C8502A',
      tabBarInactiveTintColor: '#9E8878',
      tabBarStyle: { backgroundColor: '#fff', borderTopColor: '#EDE8E4' },
      headerStyle: { backgroundColor: '#fff' },
      headerTintColor: '#C8502A',
      headerTitleStyle: { fontWeight: 'bold' },
    }}>
      <Tab.Screen name="Home" component={HomeStack} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>, headerShown: false }} />
      <Tab.Screen name="Cuisines" component={CuisinesScreen} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🌍</Text> }} />
      <Tab.Screen name="Community" component={CommunityScreen} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>💬</Text> }} />
      <Tab.Screen name="Ingredients" component={IngredientTrackerScreen} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛒</Text>, title: 'Ingredients' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text> }} />
      <Tab.Screen name="Support" component={SupportScreen} options={{ tabBarIcon: () => <Text style={{ fontSize: 20 }}>❓</Text>, title: 'Help & Support' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FAF7F4' }}>
      <Text style={{ fontSize: 40, marginBottom: 16 }}>🍽️</Text>
      <ActivityIndicator size="large" color="#C8502A" />
    </View>
  );

  return (
    <NavigationContainer>
      {user ? <MainApp /> : <LoginScreen onLogin={() => {}} />}
    </NavigationContainer>
  );
}