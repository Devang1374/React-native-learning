import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={style.container}>
      <View style={style.navMenu}>
        <Pressable
          style={({ pressed }) => [style.navButton, pressed && style.navButtonPressed]}
          onPress={() => router.push('/counter')}>
          <Text style={style.navText}>Couter</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [style.navButton, pressed && style.navButtonPressed]}
          onPress={() => router.push('/greating')}>
          <Text style={style.navText}>Greating</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [style.navButton, pressed && style.navButtonPressed]}
          onPress={() => router.push('/task')}>
          <Text style={style.navText}>Task</Text>
        </Pressable>
      </View>

      <View style={style.content}>
        <Text style={style.title}>Home Screen</Text>
        <Text style={style.subtitle}>Wellcome to home screen!</Text>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 16,
  },
  navMenu: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: '#1F2937',
    padding: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#374151',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  navButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonPressed: {
    backgroundColor: '#3B82F6',
    opacity: 0.9,
  },
  navText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center', // centers top-to-bottom
    alignItems: 'center',     // centers left-to-right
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