import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>

      <Text style={styles.label}>Full name</Text>
      <Text style={styles.value}>Amran Hawaga</Text>

      <Text style={styles.label}>Student ID</Text>
      <Text style={styles.value}>101563789</Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Main')}>
        <Text style={styles.buttonText}>Back to Main</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f6fa' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, color: '#1e2a3a' },
  label: { fontSize: 14, color: '#666', marginTop: 12 },
  value: { fontSize: 20, fontWeight: '600', color: '#111', marginTop: 4 },
  button: {
    marginTop: 32,
    backgroundColor: '#2f6fed',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
