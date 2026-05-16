import { useEffect, useRef, useMemo } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

export default function RecordButton({ isRecording, onPress, disabled = false }) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const scale = useRef(new Animated.Value(1)).current;
  const ring1 = useRef(new Animated.Value(1)).current;
  const ring2 = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, { toValue: 0.92, duration: 500, useNativeDriver: true }),
          Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(ring1, { toValue: 1.5, duration: 800, useNativeDriver: true }),
          Animated.timing(ring1, { toValue: 1, duration: 0, useNativeDriver: true }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.delay(400),
          Animated.timing(ring2, { toValue: 1.8, duration: 800, useNativeDriver: true }),
          Animated.timing(ring2, { toValue: 1, duration: 0, useNativeDriver: true }),
        ])
      ).start();
    } else {
      scale.stopAnimation();
      ring1.stopAnimation();
      ring2.stopAnimation();
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
      Animated.timing(ring1, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      Animated.timing(ring2, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    }
  }, [isRecording]);

  const ringOpacity1 = ring1.interpolate({ inputRange: [1, 1.5], outputRange: [0.4, 0] });
  const ringOpacity2 = ring2.interpolate({ inputRange: [1, 1.8], outputRange: [0.25, 0] });

  return (
    <View style={styles.wrapper}>
      {isRecording && (
        <>
          <Animated.View
            style={[
              styles.ring,
              {
                transform: [{ scale: ring1 }],
                opacity: ringOpacity1,
                backgroundColor: theme.colors.error,
              },
            ]}
          />
          <Animated.View
            style={[
              styles.ring,
              {
                transform: [{ scale: ring2 }],
                opacity: ringOpacity2,
                backgroundColor: theme.colors.error,
              },
            ]}
          />
        </>
      )}
      <Animated.View style={{ transform: [{ scale }] }}>
        <TouchableOpacity
          style={[
            styles.button,
            isRecording && styles.buttonRecording,
            disabled && styles.buttonDisabled,
          ]}
          onPress={onPress}
          disabled={disabled}
          activeOpacity={0.85}
        >
          {isRecording ? (
            <View style={styles.stopIcon} />
          ) : (
            <Ionicons name="mic" size={32} color="#FFFFFF" />
          )}
        </TouchableOpacity>
      </Animated.View>
      <Text style={[styles.label, isRecording && styles.labelRecording]}>
        {isRecording ? 'Tap to stop' : 'Tap to speak'}
      </Text>
    </View>
  );
}

const BUTTON_SIZE = 80;

function makeStyles(theme) {
  return StyleSheet.create({
    wrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 120,
    },
    ring: {
      position: 'absolute',
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,
      borderRadius: BUTTON_SIZE / 2,
    },
    button: {
      width: BUTTON_SIZE,
      height: BUTTON_SIZE,
      borderRadius: BUTTON_SIZE / 2,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.shadow.md,
    },
    buttonRecording: {
      backgroundColor: theme.colors.error,
    },
    buttonDisabled: {
      backgroundColor: theme.colors.border,
    },
    stopIcon: {
      width: 24,
      height: 24,
      borderRadius: 4,
      backgroundColor: '#FFFFFF',
    },
    label: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.sm,
      fontWeight: '500',
    },
    labelRecording: {
      color: theme.colors.error,
      fontWeight: '600',
    },
  });
}
