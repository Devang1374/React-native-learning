import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={style.container}>
      <Text style={style.title}>Home Screen</Text>
      <Text style={style.subtitle}>Wellcome to home screen!</Text>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // centers top-to-bottom
    alignItems: 'center',     // centers left-to-right
    backgroundColor: '#111827',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 16,
    marginTop: 8,
  },
});