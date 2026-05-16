import { useMemo } from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../contexts/ThemeContext';

function TabIcon({ iconName, label, focused }) {
  const { theme } = useTheme();
  return (
    <View style={styles.iconWrapper}>
      <Ionicons
        name={focused ? iconName : `${iconName}-outline`}
        size={22}
        color={focused ? theme.colors.primary : theme.colors.textTertiary}
      />
      <Text
        numberOfLines={1}
        style={[styles.label, { color: focused ? theme.colors.primary : theme.colors.textTertiary, fontWeight: focused ? '600' : '500' }]}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          paddingTop: 8,
          height: 64 + insets.bottom,
          paddingBottom: 8 + insets.bottom,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon iconName="home" label="Home" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="subjects"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon iconName="book" label="Subjects" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon iconName="bar-chart" label="Progress" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon iconName="settings" label="Settings" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    alignItems: 'center',
    gap: 2,
    minWidth: 60,
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
  },
});
