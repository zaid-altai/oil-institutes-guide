/** @format */

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  Pressable,
  StyleSheet,
  StatusBar as RNBar,
  I18nManager,
  Linking,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons, MaterialCommunityIcons as MCI } from "@expo/vector-icons";
import { ListScreen } from "./src/screens";
import Institutes from "./src/Institutes";
import Sections from "./src/Sections";
import Curriculum from "./src/Curriculum";
import Quiz from "./src/Quiz";
import Onboarding from "./src/Onboarding";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Me from "./src/Me";
import QuizIntro from "./src/QuizIntro";
import About from "./src/About";
import Hero from "./src/Hero";
import QuizBanner from "./src/QuizBanner";
import NewsTicker from "./src/NewsTicker";
import { ImageBackground } from "react-native";
import AdmissionStatus from "./src/AdmissionStatus";
import { BackHandler } from "react-native";
// الشاشات تفترض الاتجاه الافتراضي، لذلك نلغي RTL الإجباري السابق
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

const NAVY = "#0B2A5B",
  GOLD = "#F2A900",
  TOP = RNBar.currentHeight || 30;

const BIG = [
  {
    k: "sections",
    t: "الأقسام\nوالتخصصات",
    i: "water",
    bg: "#D7F2EA",
    c: "#12705A",
  },
  {
    k: "institutes",
    t: "المعاهد\nالنفطية",
    i: "book-open-page-variant",
    bg: "#FDEBC8",
    c: "#D98E04",
  },
  {
    k: "curriculum",
    t: "المناهج\nالدراسية",
    i: "school",
    bg: "#DDE6FB",
    c: NAVY,
  },
];
const SMALL = [
  { k: "glossary", t: "قاموس\nالمصطلحات النفطية", i: "book-alphabet" },
  { k: "library", t: "الملازم والمصادر\nالتعليمية", i: "bookshelf" },
  {
    k: "exams",
    t: "الامتحانات\nوالأسئلة السابقة",
    i: "file-document-check-outline",
  },
  { k: "news", t: "الأخبار\nوالإعلانات", i: "bullhorn" },
  { k: "calc", t: "حاسبة\nالدرجات", i: "calculator" },
  { k: "schedule", t: "جدول\nالمحاضرات", i: "calendar-month" },
];
const MENU = [
  ["home", "الرئيسية", "home"],
  ["institutes", "المعاهد النفطية", "bank"],
  ["sections", "الأقسام والتخصصات", "sitemap"],
  ["curriculum", "المناهج الدراسية", "book-open-variant"],
  ["exams", "اسئلة نفطية", "clipboard-text"],
  ["glossary", "قاموس المصطلحات", "book-alphabet"],
  ["about", "حول التطبيق", "information"],
];
const TABS = [
  ["home", "الرئيسية", "home"],
  ["glossary", "مصطلحات نفطية", "book"],
  ["exams", "اختبر نفسك", "help-circle"],
  ["me", "انا", "person"],
  ["about", "حول", "information-circle"],
];
const TITLES = {
  institutes: "المعاهد النفطية",
  sections: "الأقسام والتخصصات",
  curriculum: "المناهج الدراسية",
  library: "الملازم والمصادر",
  exams: "الامتحانات والأسئلة",
  glossary: "قاموس المصطلحات",
  search: "بحث",
  favs: "المفضلة",
  news: "الأخبار والإعلانات",
  calc: "حاسبة الدرجات",
  schedule: "جدول المحاضرات",
  about: "حول التطبيق",
  account: "حسابي",
  settings: "الإعدادات",
};

function Soon() {
  return (
    <View style={s.soon}>
      <MCI name='hammer-wrench' size={44} color={GOLD} />
      <Text style={s.soonT}>هذا القسم قيد التطوير</Text>
    </View>
  );
}
function Favs() {
  const { favs } = useFav();
  if (!favs.length)
    return (
      <View style={s.soon}>
        <Ionicons name='star-outline' size={44} color={GOLD} />
        <Text style={s.soonT}>لا توجد عناصر مفضلة بعد</Text>
      </View>
    );
  return (
    <ScrollView style={{ padding: 12 }}>
      {favs.map((f) => (
        <View key={f.id} style={s.fav}>
          <Text style={s.favT}>{f.title}</Text>
          <Text style={s.favS}>{f.sub}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
const KEY = "quizProgress";
const save = (progress) =>
  AsyncStorage.setItem(KEY, JSON.stringify(progress)).catch(() => {});
function Page({ k }) {
  const [index, setIndex] = useState(null);
  const [storagedFinished, setStoragedFinished] = useState(false);
  const [finished, setFinished] = useState(false);
  const getIndex = async () => {
    const data = await AsyncStorage.getItem(KEY);
    setIndex(JSON.parse(data).index);
    setStoragedFinished(JSON.parse(data).finished);
  };
  const getstoragedFinished = async () => {
    const data = await AsyncStorage.getItem(KEY);
    setStoragedFinished(JSON.parse(data).finished);
  };
  useEffect(() => {
    getIndex();
  }, []);
  useEffect(() => {
    getstoragedFinished();
  }, [finished]);
  if (k === "institutes") return <Institutes />;
  if (k === "sections") return <Sections />;
  if (k === "curriculum") return <Curriculum />;
  if (k === "glossary") return <ListScreen />;
  if (k === "exams") {
    if (index !== 0) {
      return (
        <Quiz
          save={save}
          storagedFinished={storagedFinished}
          setFinished={setFinished}
        />
      );
    } else {
      return (
        <QuizIntro
          save={save}
          storagedFinished={storagedFinished}
          setFinished={setFinished}
        />
      );
    }
  }
  if (k === "me") return <Me />;
  if (k === "about") return <About />;
  return <Soon />;
}

function Home({ go, openMenu }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Hero openMenu={openMenu} />

      <View style={s.body}>
        <View style={s.rowRev}>
          {BIG.map((b) => (
            <TouchableOpacity
              key={b.k}
              style={[s.big, { backgroundColor: b.bg }]}
              onPress={() => go(b.k)}>
              <MCI name={b.i} size={42} color={b.c} />
              <Text style={s.bigT}>{b.t}</Text>
              <View style={[s.dot, { backgroundColor: b.c }]}>
                <Ionicons name='chevron-forward' size={16} color='#fff' />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <QuizBanner onPress={() => go("exams")} />
        {/* <NewsSection /> */}
        <NewsTicker
          news={[
            "إعلان نتائج الاختبارات النهائية قريباً",
            "إضافة مجموعة جديدة من المصطلحات النفطية",
            "تم تحديث المناهج الدراسية لهذا الفصل",
            "مرحباً بكم في تطبيق المعاهد النفطية",
          ]}
        />
        <AdmissionStatus />
      </View>
    </ScrollView>
  );
}

function Drawer({ visible, close, go, page }) {
  const openLink = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("Cannot open link:", error);
    }
  };
  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={close}>
      <View style={s.overlay}>
        <Pressable style={{ flex: 1 }} onPress={close} />
        <View style={s.drawer}>
          <ImageBackground
            source={require("./images/drawer-image.jpg")}
            style={s.dHead}
            imageStyle={{ opacity: 0.8 }}
            blurRadius={5}>
            <View style={s.dOverlay} />

            <TouchableOpacity onPress={close} style={s.closeBtn}>
              <Ionicons name='close' size={27} color='#fff' />
            </TouchableOpacity>

            <View style={s.logo}>
              <MCI name='water' size={38} color={GOLD} />
            </View>

            <Text style={s.dTitle}>دليل معاهد النفط في العراق</Text>
            <Text style={s.dSub}>معاً نحو مستقبل مهني أفضل</Text>
          </ImageBackground>

          <ScrollView>
            {MENU.map(
              (
                [k, t, i], //afham shno k, t, i
              ) => (
                <TouchableOpacity
                  key={k}
                  style={[s.item, page === k && { backgroundColor: "#DDE6FB" }]}
                  onPress={() => {
                    close();
                    go(k);
                  }}>
                  <MCI name={i} size={24} color={NAVY} />
                  <Text style={s.itemT}>{t}</Text>
                  <Ionicons name='chevron-back' size={18} color='#666' />
                </TouchableOpacity>
              ),
            )}

            <View style={s.contactCard}>
              <View style={s.socialContainer}>
                <TouchableOpacity
                  style={s.socialItem}
                  onPress={() =>
                    openLink(
                      "https://www.facebook.com/zaid.altai.150912?rdid=QVHRdZyvyoUQyhav&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Cxf95fEtq%2F#",
                    )
                  }>
                  <MCI name='facebook' size={23} color='#1877F2' />
                  <Text style={s.socialText}>Facebook</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={s.socialItem}
                  onPress={() =>
                    openLink(
                      "https://www.instagram.com/zaidaltai5?igsh=ZGoxZ3ExY3hkY3Z0",
                    )
                  }>
                  <MCI name='instagram' size={23} color='#D94683' />
                  <Text style={s.socialText}>Instagram</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={s.socialItem}
                  onPress={() =>
                    openLink(
                      "https://api.whatsapp.com/send/?phone=+9647870020515&text&type=phone_number&app_absent=0",
                    )
                  }>
                  <MCI name='whatsapp' size={23} color='#25D366' />
                  <Text style={s.socialText}>WhatsApp</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function Shell() {
  const [stack, setStack] = useState(["home"]);
  const [menu, setMenu] = useState(false);
  const page = stack[stack.length - 1];
  const activeTab = TABS.some((t) => t[0] === page) ? page : "";

  // فتح صفحة جديدة فوق الحالية (من بطاقات الرئيسية أو القائمة الجانبية)
  const go = (k) => setStack((s) => (s[s.length - 1] === k ? s : [...s, k]));

  // الرجوع للصفحة السابقة
  const goBack = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));

  // التبويبات السفلية: تبدأ سجلاً جديداً، والرجوع منها يعود للرئيسية
  const goTab = (k) => setStack(k === "home" ? ["home"] : ["home", k]);

  // زر الرجوع في الهاتف
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (menu) {
        setMenu(false);
        return true;
      }
      if (stack.length > 1) {
        goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack, menu]);

  return (
    <View style={{ flex: 1, backgroundColor: "#F4F6FB" }}>
      <StatusBar style='light' />
      {page === "home" ?
        <View style={{ flex: 1 }}>
          <Home go={go} openMenu={() => setMenu(true)} />
        </View>
      : <View style={{ flex: 1 }}>
          <View style={s.top}>
            <TouchableOpacity onPress={goBack}>
              <Ionicons name='arrow-forward' size={26} color='#fff' />
            </TouchableOpacity>
            <Text style={s.topT}>{TITLES[page]}</Text>
            <TouchableOpacity onPress={() => setMenu(true)}>
              <Ionicons name='menu' size={28} color='#fff' />
            </TouchableOpacity>
          </View>
          <Page k={page} />
        </View>
      }
      <View style={s.tabs}>
        {TABS.map(([k, t, i]) => {
          const on = activeTab === k;
          return (
            <TouchableOpacity key={k} style={s.tab} onPress={() => goTab(k)}>
              <Ionicons name={i} size={24} color={on ? NAVY : "#9AA3B5"} />
              <Text
                style={{
                  fontSize: 11,
                  color: on ? NAVY : "#9AA3B5",
                  fontWeight: on ? "700" : "400",
                }}>
                {t}
              </Text>
              {on && <View style={s.tabLine} />}
            </TouchableOpacity>
          );
        })}
      </View>
      <Drawer visible={menu} close={() => setMenu(false)} go={go} page={page} />
    </View>
  );
}
export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await AsyncStorage.getItem("user");
        if (data) {
          setUser(JSON.parse(data));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [onboarded]);
  useEffect(() => {
    save();
  }, []);
  if (loading) return null;
  if (!user) {
    return <Onboarding setOnboarded={setOnboarded} />;
  }
  if (user) {
    return <Shell />;
  }
}

const sh = {
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 8,
  elevation: 3,
};
const s = StyleSheet.create({
  hero: {
    backgroundColor: NAVY,
    paddingTop: TOP + 10,
    paddingHorizontal: 20,
    paddingBottom: 46,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
  },
  circle: {
    position: "absolute",
    left: -60,
    top: 20,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#163A7A",
    opacity: 0.6,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#E53935",
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeT: { color: "#fff", fontSize: 11, fontWeight: "700" },
  h1: { color: "#fff", fontSize: 30, fontWeight: "800", textAlign: "right" },
  h2: { color: "#D5DCEC", fontSize: 15, textAlign: "right", marginTop: 8 },
  body: { padding: 14, marginTop: 0 },
  rowRev: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginTop: "-25",
  },
  big: {
    width: "31.5%",
    borderRadius: 20,
    padding: 12,
    alignItems: "center",
    minHeight: 150,
    justifyContent: "space-between",
    ...sh,
  },
  bigT: {
    fontWeight: "800",
    color: "#1B1B1B",
    textAlign: "center",
    fontSize: 14,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  secRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginVertical: 16,
  },
  sec: { fontSize: 18, fontWeight: "800", color: "#1B1B1B", marginRight: 8 },
  bar: { width: 4, height: 22, backgroundColor: GOLD, borderRadius: 2 },
  small: {
    width: "31.5%",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: "center",
    marginBottom: 12,
    minHeight: 100,
    justifyContent: "center",
    ...sh,
  },
  smallT: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    color: "#1B1B1B",
    marginTop: 8,
  },
  banner: {
    backgroundColor: NAVY,
    borderRadius: 18,
    padding: 18,
    marginTop: 6,
    marginBottom: 14,
    alignItems: "flex-end",
  },
  banT: { color: "#fff", fontSize: 17, fontWeight: "800", textAlign: "right" },
  banBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GOLD,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginTop: 12,
  },
  top: {
    backgroundColor: NAVY,
    paddingTop: TOP + 10,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  topT: { color: "#fff", fontSize: 18, fontWeight: "800" },
  tabs: {
    flexDirection: "row-reverse",
    backgroundColor: "#fff",
    paddingTop: 8,
    paddingBottom: 12,
    ...sh,
  },
  tab: { flex: 1, alignItems: "center" },
  tabLine: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: GOLD,
    marginTop: 4,
  },
  soon: { flex: 1, alignItems: "center", justifyContent: "center" },
  soonT: { color: "#667085", marginTop: 10, fontSize: 16 },
  fav: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  favT: { fontWeight: "700", color: NAVY, textAlign: "right", fontSize: 16 },
  favS: { color: "#667085", textAlign: "right" },
  overlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  drawer: { width: "80%", backgroundColor: "#fff" },
  dHead: {
    backgroundColor: NAVY,
    paddingTop: TOP + 8,
    paddingBottom: 22,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: GOLD,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  dTitle: { color: "#fff", fontSize: 17, fontWeight: "800" },
  dSub: { color: "#D5DCEC", fontSize: 12, marginTop: 4 },
  item: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 10,
    marginTop: 4,
    borderRadius: 12,
  },
  itemT: {
    flex: 1,
    textAlign: "right",
    marginRight: 12,
    fontSize: 15,
    fontWeight: "700",
    color: "#1B1B1B",
  },
  contact: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#DDE6FB",
    margin: 14,
    padding: 14,
    borderRadius: 14,
  },

  contactCard: {
    marginTop: 22,
    padding: 17,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8EDF3",
    gap: 16,
  },

  contactHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
  },

  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: NAVY,
    alignItems: "center",
    justifyContent: "center",
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: NAVY,
    textAlign: "right",
  },

  contactSubtitle: {
    fontSize: 11,
    color: "#8995A5",
    marginTop: 4,
    textAlign: "right",
  },

  contactDivider: {
    height: 1,
    backgroundColor: "#EEF1F5",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  socialItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingVertical: 5,
  },

  socialText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#64748B",
  },

  dOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5, 20, 40, 0.72)",
  },

  closeBtn: {
    position: "absolute",
    top: 15,
    left: 15,
    zIndex: 2,
  },

  logo: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  dTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "center",
  },

  dSub: {
    color: "#D5DCE5",
    fontSize: 12,
    marginTop: 8,
  },
});
