/** @format */

import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
} from "react-native";
import { MaterialIcons as Icon } from "@expo/vector-icons";
import Quiz from "./Quiz";
import BANK from "./questionsBank";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900";
const ROUND = 10; // اجعله مطابقاً لقيمة ROUND في Quiz.js

const STEPS = [
  ["visibility", "اقرأ السؤال بتركيز"],
  ["touch-app", "اختر إجابتك"],
  ["emoji-events", "اجمع النقاط"],
];
const RANKS = [
  ["سائل مبتدئ", "أقل من 50%", "#8FA3C8"],
  ["فني محترف", "50% وما فوق", "#5FC98B"],
  ["خبير نفطي", "80% وما فوق", GOLD],
];

function FadeIn({ delay = 0, children, style }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, {
      toValue: 1,
      duration: 450,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, []);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: v,
          transform: [
            {
              translateY: v.interpolate({
                inputRange: [0, 1],
                outputRange: [24, 0],
              }),
            },
          ],
        },
      ]}>
      {children}
    </Animated.View>
  );
}

export default function QuizIntro({ save, storagedFinished, setFinished }) {
  const [started, setStarted] = useState(false);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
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
    loop.start();
    return () => loop.stop();
  }, []);

  if (started)
    return (
      <Quiz
        autoStart
        save={save}
        storagedFinished={storagedFinished}
        setFinished={setFinished}
      />
    );

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.1],
  });
  const glow = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.2, 0.55],
  });
  const btnScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.04],
  });

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      showsVerticalScrollIndicator={false}>
      <View
        style={[
          s.circle,
          { width: 240, height: 240, borderRadius: 120, left: -90, top: -50 },
        ]}
      />
      <View
        style={[
          s.circle,
          { width: 170, height: 170, borderRadius: 85, right: -60, top: 190 },
        ]}
      />

      <FadeIn style={s.hero}>
        <Animated.View
          style={[s.halo, { opacity: glow, transform: [{ scale }] }]}
        />
        <Animated.View style={[s.trophy, { transform: [{ scale }] }]}>
          <Icon name='emoji-events' size={64} color={GOLD} />
        </Animated.View>
        <View style={s.tag}>
          <Icon name='bolt' size={16} color={NAVY} />
          <Text style={s.tagT}>تحدّي</Text>
        </View>
        <Text style={s.title}>هل أنت جاهز؟</Text>
        <Text style={s.sub}>اختبر معلوماتك النفطية</Text>
      </FadeIn>

      <FadeIn delay={200} style={s.stats}>
        <View style={s.stat}>
          <Text style={s.statN}>{ROUND}</Text>
          <Text style={s.statL}>أسئلة</Text>
        </View>
        <View style={s.stat}>
          <Icon name='shuffle' size={26} color={GOLD} />
          <Text style={s.statL}>عشوائية دائماً</Text>
        </View>
      </FadeIn>

      <FadeIn delay={350} style={s.card}>
        <Text style={s.cardT}>كيف يعمل التحدي؟</Text>
        {STEPS.map(([ic, t], i) => (
          <View key={t} style={s.step}>
            <View style={s.stepNum}>
              <Text style={s.stepNumT}>{i + 1}</Text>
            </View>
            <Text style={s.stepT}>{t}</Text>
            <Icon name={ic} size={22} color={GOLD} />
          </View>
        ))}
      </FadeIn>

      <FadeIn delay={650}>
        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <TouchableOpacity
            style={s.btn}
            activeOpacity={0.85}
            onPress={() => setStarted(true)}>
            <Text style={s.btnT}>ابدأ التحدي</Text>
            <Icon name='bolt' size={26} color={NAVY} />
          </TouchableOpacity>
        </Animated.View>
        <Text style={s.hint}>لا يوجد وقت محدد، لكن كل إجابة تُحسب!</Text>
      </FadeIn>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: NAVY },
  content: { padding: 18, paddingBottom: 36 },
  circle: { position: "absolute", backgroundColor: "#163A7A", opacity: 0.5 },

  hero: { alignItems: "center", marginTop: 8, marginBottom: 20 },
  halo: {
    position: "absolute",
    top: 0,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: GOLD,
  },
  trophy: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: NAVY,
    borderWidth: 3,
    borderColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  tag: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: GOLD,
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginTop: 14,
  },
  tagT: { color: NAVY, fontWeight: "800", marginRight: 4 },
  title: { color: "#fff", fontSize: 30, fontWeight: "800", marginTop: 10 },
  sub: {
    color: "#D5DCEC",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
    marginTop: 6,
    paddingHorizontal: 12,
  },

  stats: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  stat: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  statN: { color: GOLD, fontSize: 26, fontWeight: "800" },
  statL: { color: "#D5DCEC", fontSize: 12, marginTop: 4, textAlign: "center" },

  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  cardT: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "800",
    textAlign: "right",
    marginBottom: 12,
  },
  step: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 10,
  },
  stepNum: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  stepNumT: { color: NAVY, fontWeight: "800" },
  stepT: {
    flex: 1,
    color: "#fff",
    textAlign: "right",
    fontSize: 15,
    marginLeft: 8,
  },

  ranks: { flexDirection: "row-reverse", justifyContent: "space-between" },
  rank: {
    flex: 1,
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 12,
    marginHorizontal: 4,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  rankName: {
    fontWeight: "800",
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
  rankRange: {
    color: "#B8C4DE",
    fontSize: 11,
    marginTop: 2,
    textAlign: "center",
  },

  btn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: 18,
    paddingVertical: 17,
    marginTop: 6,
    shadowColor: GOLD,
    shadowOpacity: 0.55,
    shadowRadius: 14,
    elevation: 8,
  },
  btnT: { color: NAVY, fontSize: 20, fontWeight: "800", marginLeft: 8 },
  hint: { color: "#B8C4DE", textAlign: "center", marginTop: 12, fontSize: 13 },
});
