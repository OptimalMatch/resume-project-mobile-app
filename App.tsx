import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListScreen from './src/screens/ListScreen';
import DetailScreen from './src/screens/DetailScreen';

// Route params for the stack. Tighten `item` to your API's shape once you pick an API.
// TODO: replace `any` with a real `Item` type (e.g. { id: string; title: string; ... }).
export type RootStackParamList = {
  List: undefined;
  Detail: { item: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="List">
        {/* TODO: customize headers/options (title, theme). */}
        <Stack.Screen name="List" component={ListScreen} options={{ title: 'Items' }} />
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detail' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
