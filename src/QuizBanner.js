/** @format */

import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900";

export default function QuizBanner({
  onPress,
  title = "هل أنت جاهز للتحدي؟",
  sub = "اختبر معلوماتك النفطية بأسئلة متنوعة",
}) {
  const pulse = useRef(new Animated.Value(0)).current;
  const shine = useRef(new Animated.Value(0)).current;
  const twinkle = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    // لمعة تمر على الزر كل بضع ثوانٍ
    const b = Animated.loop(
      Animated.sequence([
        Animated.timing(shine, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.delay(1800),
        Animated.timing(shine, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    const c = Animated.loop(
      Animated.sequence([
        Animated.timing(twinkle, {
          toValue: 1,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(twinkle, {
          toValue: 0,
          duration: 1300,
          useNativeDriver: true,
        }),
      ]),
    );
    a.start();
    b.start();
    c.start();
    return () => {
      a.stop();
      b.stop();
      c.stop();
    };
  }, []);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1],
  });
  const glow = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.6],
  });
  const btnScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.04],
  });
  const shineX = shine.interpolate({
    inputRange: [0, 1],
    outputRange: [-70, 190],
  });
  const star1 = twinkle.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 1],
  });
  const star2 = twinkle.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.2],
  });

  return (
    <TouchableOpacity activeOpacity={0.92} onPress={onPress} style={s.card}>
      {/* زخارف الخلفية */}
      <View
        style={[
          s.circle,
          { width: 150, height: 150, borderRadius: 75, left: -45, top: -50 },
        ]}
      />
      <View
        style={[
          s.circle,
          { width: 100, height: 100, borderRadius: 50, right: 70, bottom: -45 },
        ]}
      />
      <Animated.View style={[s.starA, { opacity: star1 }]}>
        <Ionicons name='star' size={12} color={GOLD} />
      </Animated.View>
      <Animated.View style={[s.starB, { opacity: star2 }]}>
        <Ionicons name='star' size={9} color='#fff' />
      </Animated.View>

      <View style={s.row}>
        {/* الكأس */}
        <View style={s.trophyWrap}>
          <Animated.View
            style={[s.halo, { opacity: glow, transform: [{ scale }] }]}
          />
          <Animated.View style={[s.trophy, { transform: [{ scale }] }]}>
            <Ionicons name='trophy' size={36} color={GOLD} />
          </Animated.View>
        </View>

        {/* النصوص */}
        <View style={s.texts}>
          <View style={s.tag}>
            <Ionicons name='flash' size={12} color={NAVY} />
            <Text style={s.tagT}>تحدّي</Text>
          </View>
          <Text style={s.title}>{title}</Text>
          <Text style={s.sub}>{sub}</Text>
        </View>
      </View>

      {/* شريط المعلومات والزر */}
      <View style={s.bottom}>
        <View style={s.chips}>
          <View style={s.chip}>
            <Ionicons name='help-circle' size={14} color={GOLD} />
            <Text style={s.chipT}>10 أسئلة</Text>
          </View>
          <View style={s.chip}>
            <Ionicons name='shuffle' size={14} color={GOLD} />
            <Text style={s.chipT}>عشوائية</Text>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <View style={s.btn}>
            <Text style={s.btnT}>ابدأ التحدي</Text>
            <Ionicons name='arrow-back' size={18} color={NAVY} />
            <Animated.View
              pointerEvents='none'
              style={[
                s.shine,
                { transform: [{ translateX: shineX }, { skewX: "-20deg" }] },
              ]}
            />
          </View>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: NAVY,
    borderRadius: 22,
    padding: 16,
    marginVertical: 12,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "rgba(242,169,0,0.55)",
    shadowColor: GOLD,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 7,
  },
  circle: { position: "absolute", backgroundColor: "#163A7A", opacity: 0.55 },
  starA: { position: "absolute", top: 14, left: 22 },
  starB: { position: "absolute", top: 40, left: 60 },

  row: { flexDirection: "row-reverse", alignItems: "center" },
  trophyWrap: {
    width: 84,
    height: 84,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },
  halo: {
    position: "absolute",
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: GOLD,
  },
  trophy: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: NAVY,
    borderWidth: 2.5,
    borderColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },

  texts: { flex: 1, alignItems: "flex-end" },
  tag: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: GOLD,
    borderRadius: 12,
    paddingVertical: 2,
    paddingHorizontal: 10,
    marginBottom: 6,
  },
  tagT: { color: NAVY, fontWeight: "800", fontSize: 12, marginRight: 3 },
  title: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "800",
    textAlign: "right",
    lineHeight: 28,
  },
  sub: {
    color: "#D5DCEC",
    fontSize: 12.5,
    textAlign: "right",
    lineHeight: 20,
    marginTop: 2,
  },

  bottom: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 14,
  },
  chips: { flexDirection: "row-reverse" },
  chip: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 9,
    marginLeft: 6,
  },
  chipT: { color: "#fff", fontSize: 11.5, fontWeight: "700", marginRight: 4 },

  btn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: GOLD,
    borderRadius: 14,
    paddingVertical: 9,
    paddingHorizontal: 16,
    overflow: "hidden",
  },
  btnT: { color: NAVY, fontWeight: "800", fontSize: 15, marginLeft: 6 },
  shine: {
    position: "absolute",
    top: -6,
    bottom: -6,
    width: 26,
    backgroundColor: "rgba(255,255,255,0.55)",
  },
});
