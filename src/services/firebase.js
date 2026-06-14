import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCf0pWWZ8jr84eRoXKzq8X5vNSXoXy_Ipg",
  authDomain: "recipemarket-57ee8.firebaseapp.com",
  projectId: "recipemarket-57ee8",
  storageBucket: "recipemarket-57ee8.firebasestorage.app",
  messagingSenderId: "378871932440",
  appId: "1:378871932440:web:aabd2fe9f79ca88717456d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;