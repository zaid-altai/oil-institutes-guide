/** @format */

import React, { useEffect, useRef } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import { MaterialIcons as Icon } from "@expo/vector-icons";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900";

export default function Loader({ label = "جاري التحميل...", fullScreen = false, size = 72 }) {
  const spin = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 1100, easing: Easing.linear, useNativeDriver: true })
    );
    const b = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    a.start();
    b.start();
    return () => {
      a.stop();
      b.stop();
    };
  }, []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] });
  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.1] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <View style={[s.wrap, fullScreen && s.full]}>
      <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
        <Animated.View
          style={[
            s.ring,
            { width: size, height: size, borderRadius: size / 2, transform: [{ rotate }] },
          ]}
        />
        <Animated.View style={{ opacity, transform: [{ scale }] }}>
          <Icon name="opacity" size={size * 0.45} color={NAVY} />
        </Animated.View>
      </View>
      {!!label && <Text style={s.label}>{label}</Text>}
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", padding: 24 },
  full: { flex: 1, backgroundColor: "#F4F6FB" },
  ring: {
    position: "absolute",
    borderWidth: 4,
    borderColor: "rgba(242,169,0,0.2)",
    borderTopColor: GOLD,
  },
  label: { marginTop: 14, color: NAVY, fontSize: 15, fontWeight: "700" },
});