import { SafeAreaProvider } from 'react-native-safe-area-context';
import KnightSpriteScreen from './screens/KnightSpriteScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <KnightSpriteScreen />
    </SafeAreaProvider>
  );
}
