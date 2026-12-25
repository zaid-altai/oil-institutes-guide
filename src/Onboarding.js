/** @format */

import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  Easing,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar as RNBar,
  StyleSheet,
} from "react-native";
import { MaterialIcons as Icon } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
const NAVY = "#0B2A5B",
  GOLD = "#F2A900",
  TOP = RNBar.currentHeight || 40;

const INSTITUTES = [
  "معهد نفط بيجي",
  "معهد نفط كركوك",
  "معهد نفط البصرة",
  "معهد نفط ميسان",
  "معهد نفط بغداد",
];
// اقتراحات سريعة فقط، والمستخدم يكتب أي شركة أخرى
const COMPANIES = [
  "شركة نفط البصرة",
  "شركة نفط الشمال",
  "شركة نفط ميسان",
  "شركة نفط الوسط",
  "شركة الحفر العراقية",
];
const FEATURES = [
  ["account-balance", "المعاهد النفطية"],
  ["library-books", "المناهج والملازم"],
  ["sort-by-alpha", "قاموس المصطلحات"],
  ["help-outline", "اختبر نفسك"],
];

/* يظهر محتواه بحركة صعود وتلاشٍ عند ظهوره */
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
                outputRange: [22, 0],
              }),
            },
          ],
        },
      ]}>
      {children}
    </Animated.View>
  );
}

function Option({ icon, label, sub, selected, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[s.opt, selected && s.optOn]}>
      {!!icon && (
        <View style={[s.optIcon, selected && { backgroundColor: GOLD }]}>
          <Icon name={icon} size={24} color={selected ? NAVY : "#fff"} />
        </View>
      )}
      <View style={{ flex: 1 }}>
        <Text style={s.optT}>{label}</Text>
        {!!sub && <Text style={s.optS}>{sub}</Text>}
      </View>
      <Icon
        name={selected ? "check-circle" : "radio-button-unchecked"}
        size={24}
        color={selected ? NAVY : "#C5CCDA"}
      />
    </TouchableOpacity>
  );
}

export default function Onboarding({ onFinish = () => {}, setOnboarded }) {
  const [step, setStep] = useState(0);

  const [d, setD] = useState({
    name: "",
    role: null,
    institute: null,
    employed: null,
    company: "",
  });
  const set = (k, v) => setD((p) => ({ ...p, [k]: v }));

  const fade = useRef(new Animated.Value(0)).current;
  const heroH = useRef(new Animated.Value(330)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
    Animated.timing(heroH, {
      toValue: step === 0 ? 330 : 190,
      duration: 450,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
    if (step === 5) {
      pop.setValue(0);
      Animated.spring(pop, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }).start();
    }
  }, [step]);

  const valid = [
    true,
    d.name.trim().length > 1,
    !!d.role,
    !!d.institute,
    d.employed === false ||
      (d.employed === true && d.company.trim().length > 1),
    true,
  ][step];

  const next = () => (step === 5 ? onFinish(d) : setStep(step + 1));
  const isStudent = d.role === "student";

  const logoScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });
  const glow = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.25, 0.6],
  });
  const storageData = async () => {
    await AsyncStorage.setItem("user", JSON.stringify(d));
  };
  return (
    <KeyboardAvoidingView
      style={s.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {/* الجزء العلوي */}
      <Animated.View style={[s.hero, { height: heroH }]}>
        <View
          style={[
            s.circle,
            { width: 260, height: 260, borderRadius: 130, left: -90, top: -60 },
          ]}
        />
        <View
          style={[
            s.circle,
            {
              width: 180,
              height: 180,
              borderRadius: 90,
              right: -60,
              bottom: -50,
            },
          ]}
        />
        <Animated.View
          style={[s.halo, { opacity: glow, transform: [{ scale: logoScale }] }]}
        />
        <Animated.View style={[s.logo, { transform: [{ scale: logoScale }] }]}>
          <Icon name='opacity' size={step === 0 ? 52 : 38} color={GOLD} />
        </Animated.View>
        {step === 0 ?
          <Animated.View
            style={{ opacity: fade, alignItems: "center", marginTop: 14 }}>
            <Text style={s.heroSmall}>أهلاً وسهلاً بك في</Text>
            <Text style={s.heroBig}>دليل معاهد النفط</Text>
            <Text style={[s.heroBig, { color: GOLD }]}>في العراق</Text>
          </Animated.View>
        : <Text style={s.heroMini}>دليل معاهد النفط في العراق</Text>}
      </Animated.View>

      {/* الورقة البيضاء */}
      <View style={s.sheet}>
        {step > 0 && step < 5 && (
          <View style={s.progress}>
            {[1, 2, 3, 4].map((n) => (
              <View
                key={n}
                style={[s.seg, n <= step && { backgroundColor: GOLD }]}
              />
            ))}
          </View>
        )}

        <ScrollView
          contentContainerStyle={{ paddingBottom: 12 }}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}>
          <Animated.View
            style={{
              opacity: fade,
              transform: [
                {
                  translateY: fade.interpolate({
                    inputRange: [0, 1],
                    outputRange: [26, 0],
                  }),
                },
              ],
            }}>
            {step === 0 && (
              <View>
                <Text style={s.title}>
                  رفيقك من أول يوم في المعهد حتى التخرج وما بعده
                </Text>
                <Text style={s.body}>
                  كل ما يحتاجه طالب المعهد النفطي وخريجه في مكان واحد، من
                  المناهج والملازم إلى المصطلحات والاختبارات.
                </Text>
                <View style={s.grid}>
                  {FEATURES.map(([ic, t], i) => (
                    <FadeIn key={t} delay={350 + i * 130} style={s.feat}>
                      <View style={s.featIcon}>
                        <Icon name={ic} size={26} color={NAVY} />
                      </View>
                      <Text style={s.featT}>{t}</Text>
                    </FadeIn>
                  ))}
                </View>
              </View>
            )}

            {step === 1 && (
              <View>
                <Text style={s.title}>ما اسمك؟</Text>
                <Text style={s.body}>نحب أن نناديك باسمك.</Text>
                <View style={s.inputBox}>
                  <Icon name='person' size={24} color='#98A2B3' />
                  <TextInput
                    style={s.input}
                    placeholder='اكتب اسمك هنا'
                    placeholderTextColor='#98A2B3'
                    value={d.name}
                    onChangeText={(v) => set("name", v)}
                  />
                </View>
              </View>
            )}

            {step === 2 && (
              <View>
                <Text style={s.title}>أهلاً {d.name.trim()}، من أنت؟</Text>
                <Text style={s.body}>اختر ما يصفك.</Text>
                <Option
                  icon='school'
                  label='طالب في معهد نفط'
                  sub='ما زلت أدرس'
                  selected={d.role === "student"}
                  onPress={() => set("role", "student")}
                />
                <Option
                  icon='workspace-premium'
                  label='خريج معهد نفط'
                  sub='أنهيت دراستي'
                  selected={d.role === "graduate"}
                  onPress={() => set("role", "graduate")}
                />
              </View>
            )}

            {step === 3 && (
              <View>
                <Text style={s.title}>
                  {isStudent ? "في أي معهد تدرس؟" : "من أي معهد تخرجت؟"}
                </Text>
                <Text style={s.body}>اختر معهدك.</Text>
                {INSTITUTES.map((n) => (
                  <Option
                    key={n}
                    icon='account-balance'
                    label={n}
                    selected={d.institute === n}
                    onPress={() => set("institute", n)}
                  />
                ))}
              </View>
            )}

            {step === 4 && (
              <View>
                <Text style={s.title}>هل أنت موظف حالياً؟</Text>
                <Text style={s.body}>يساعدنا هذا على تقديم محتوى يناسبك.</Text>
                <Option
                  icon='work'
                  label='نعم، أنا موظف'
                  selected={d.employed === true}
                  onPress={() => set("employed", true)}
                />
                <Option
                  icon='search'
                  label='لا، لست موظفاً'
                  selected={d.employed === false}
                  onPress={() => {
                    set("employed", false);
                    set("company", "");
                  }}
                />
                {d.employed === true && (
                  <FadeIn>
                    <Text style={s.label}>في أي شركة نفطية؟</Text>
                    <View style={s.inputBox}>
                      <Icon name='business' size={24} color='#98A2B3' />
                      <TextInput
                        style={s.input}
                        placeholder='اسم الشركة'
                        placeholderTextColor='#98A2B3'
                        value={d.company}
                        onChangeText={(v) => set("company", v)}
                      />
                    </View>
                    <View style={s.chips}>
                      {COMPANIES.map((c) => (
                        <TouchableOpacity
                          key={c}
                          onPress={() => set("company", c)}
                          style={[
                            s.chip,
                            d.company === c && { backgroundColor: NAVY },
                          ]}>
                          <Text
                            style={[
                              s.chipT,
                              d.company === c && { color: "#fff" },
                            ]}>
                            {c}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </FadeIn>
                )}
              </View>
            )}

            {step === 5 && (
              <View style={{ alignItems: "center" }}>
                <Animated.View
                  style={[s.done, { transform: [{ scale: pop }] }]}>
                  <Icon name='check' size={52} color={NAVY} />
                </Animated.View>
                <Text style={[s.title, { textAlign: "center", marginTop: 16 }]}>
                  أهلاً بك يا {d.name.trim()}!
                </Text>
                <Text style={[s.body, { textAlign: "center" }]}>
                  جهّزنا لك التطبيق، ونتمنى لك رحلة موفقة في عالم الصناعة
                  النفطية.
                </Text>
                <View style={s.summary}>
                  <Text style={s.sumT}>
                    {isStudent ? "طالب" : "خريج"} • {d.institute}
                  </Text>
                  {d.employed && (
                    <Text style={s.sumT}>موظف في {d.company}</Text>
                  )}
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>

        {/* الأزرار */}
        <View style={s.btnRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            disabled={!valid}
            onPress={async () => {
              next();
              if (step === 5) {
                storageData();
                setOnboarded(true);
                console.log(await AsyncStorage.getItem("user"));
              }
            }}
            style={[s.next, !valid && { opacity: 0.4 }]}>
            <Text style={s.nextT}>
              {step === 0 ?
                "ابدأ الآن"
              : step === 5 ?
                "ادخل إلى التطبيق"
              : "التالي"}
            </Text>
            <Icon name='arrow-back' size={22} color={NAVY} />
          </TouchableOpacity>
          {step > 0 && step < 5 && (
            <TouchableOpacity onPress={() => setStep(step - 1)} style={s.back}>
              <Icon name='arrow-forward' size={22} color={NAVY} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: NAVY },
  hero: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: TOP,
    overflow: "hidden",
  },
  circle: { position: "absolute", backgroundColor: "#163A7A", opacity: 0.55 },
  halo: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: GOLD,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: NAVY,
    borderWidth: 2.5,
    borderColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
  },
  heroSmall: { color: "#D5DCEC", fontSize: 15 },
  heroBig: { color: "#fff", fontSize: 30, fontWeight: "800" },
  heroMini: { color: "#fff", fontSize: 15, fontWeight: "700", marginTop: 8 },

  sheet: {
    flex: 1,
    backgroundColor: "#F8F9FC",
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 20,
    paddingTop: 22,
  },
  progress: { flexDirection: "row-reverse", marginBottom: 18 },
  seg: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#DDE3F0",
    marginHorizontal: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: NAVY,
    textAlign: "right",
    lineHeight: 32,
  },
  body: {
    fontSize: 15,
    color: "#667085",
    textAlign: "right",
    lineHeight: 24,
    marginTop: 6,
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "800",
    color: NAVY,
    textAlign: "right",
    marginTop: 14,
    marginBottom: 8,
  },

  grid: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  feat: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  featIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#FDEBC8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  featT: { fontWeight: "800", color: NAVY, fontSize: 14, textAlign: "center" },

  inputBox: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: "#E3E8F2",
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
    textAlign: "right",
    fontSize: 16,
    color: "#1B1B1B",
  },

  opt: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#E3E8F2",
  },
  optOn: { borderColor: NAVY, backgroundColor: "#EEF2FC" },
  optIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: NAVY,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  optT: { fontSize: 16, fontWeight: "800", color: NAVY, textAlign: "right" },
  optS: { color: "#667085", marginTop: 2, textAlign: "right" },

  chips: { flexDirection: "row-reverse", flexWrap: "wrap", marginTop: 12 },
  chip: {
    backgroundColor: "#E7ECF8",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginLeft: 8,
    marginBottom: 8,
  },
  chipT: { color: NAVY, fontWeight: "700", fontSize: 13 },

  done: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },
  summary: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    marginTop: 8,
    alignSelf: "stretch",
  },
  sumT: { color: NAVY, fontWeight: "700", textAlign: "center", lineHeight: 26 },

  btnRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingVertical: 14,
  },
  next: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GOLD,
    borderRadius: 16,
    paddingVertical: 15,
    shadowColor: GOLD,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  nextT: { color: NAVY, fontSize: 17, fontWeight: "800", marginHorizontal: 8 },
  back: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#E7ECF8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
});
