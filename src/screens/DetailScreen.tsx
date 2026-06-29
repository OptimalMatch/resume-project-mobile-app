import { View, Text, StyleSheet, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  // The item was passed in from ListScreen via route params (Milestone 4).
  const { item } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* TODO: render the fields your API actually returns (image, description, etc.). */}
      <Text style={styles.title}>{item?.title ?? 'Untitled'}</Text>

      {/* TODO (Milestone 6): add a "favorite" toggle and persist it with AsyncStorage. */}

      {/* Temporary: dump the raw item so you can see what fields are available. */}
      <Text style={styles.code}>{JSON.stringify(item, null, 2)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  code: { fontFamily: 'monospace', fontSize: 12, color: '#444' },
});
