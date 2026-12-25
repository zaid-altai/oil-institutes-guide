/** @format */

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SectionList,
  Modal,
  Pressable,
  ScrollView,
  Alert,
  Linking,
  StyleSheet,
} from "react-native";
import { MaterialIcons as Icon } from "@expo/vector-icons";
import { Platform } from "react-native";
import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";
const NAVY = "#0B2A5B";

// كل مادة: [اسم المادة, رابط الـ PDF]. اترك الرابط "" إن لم يتوفر بعد.
// أسماء المواد أدناه تجريبية، استبدلها بالمواد الحقيقية لكل اختصاص.
const DEPARTMENTS = [
  {
    id: "refining",
    name: "قسم التصفية",
    icon: "opacity",
    color: "#12705A",
    bg: "#D7F2EA",
    data: [
      {
        name: "تقنية الغاز",
        icon: "local-fire-department",
        stage1: [
          [
            "تقنية الغاز",
            require("../gas1/1_4902233331866796121 تقنية الغاز.pdf"),
          ],
          [
            "مبادئ حراريات",
            require("../gas1/مبادئ_حرارية_آبۣۗہنۣۗہ_دُيۣۗہآلَى.pdf"),
          ],
          [
            "مختبر جريان موائع",
            require("../gas1/ملزمة مختبر جريان الموائع .pdf"),
          ],
          ["جريان الموائع", require("../gas1/جريان الموائع - المحدثة.pdf")],
          ["قياسات نقل ملكية", require("../gas1/ملزمة قياسات المحدثة.pdf")],
          [
            "انكليزي",
            require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf"),
          ],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          [
            "وحدات تشغيلية",
            require("../gas2/2ملزمة_الوحدات_التشغيلية_محمد_ناصر_النهائية_.pdf"),
          ],
          ["ديناميك حرارة", require("../gas2/ملزمة الثرموداينمك2003.pdf")],
          ["عمليات الفصل", require("../gas2/عمليات الفصل.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
      {
        name: "التشغيل والسيطرة",
        icon: "tune",
        stage1: [
          [
            "تقنية الزيوت الخفيفة",
            require("../operating1/ت_الزيوت االخفيفة.pdf"),
          ],
          ["فحوصات النفط", require("../operating1/فحوصات النفط معهد بصرة.pdf")],
          [
            "جريان الموائع",
            require("../operating1/جريان الموائع - المحدثة.pdf"),
          ],
          [
            "مختبر انتقال حرارة",
            require("../operating1/ملزمة مختبر انتقال حرارة.pdf"),
          ],
          ["مختبر تصفية", require("../operating1/ملزمة مختبر التصفية.pdf")],
          [
            "قياسات و نقل ملكية",
            require("../operating1/ملزمة قياسات المحدثة.pdf"),
          ],
          [
            "مختبر جريان موائع",
            require("../operating1/ملزمة مختبر جريان الموائع .pdf"),
          ],
          ["انتقال حرارة", require("../operating1/DOC-20210803-WA0009..pdf")],
          [
            "انكليزي",
            require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf"),
          ],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["انتقال مادة", require("../operating2/2_5463146848019551330.pdf")],
          ["تقنية زيوت ثقيلة", require("../operating2/تقنية الزيوت الثقيله.pdf")],
          ["مختبر تصفية", require("../operating2/ملزمة مختبر التصفية.pdf")],
          ["المعدات الصناعية", require("../operating2/المعدات.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
      {
        name: "التحليلات النفطية",
        icon: "science",
        stage1: [
          ["تقنية نفط و غاز", require("../analytics1/First-Stage.pdf")],
          ["مختبر خواص النفط و الغاز", require("../analytics1/ملزمة خواص نفط وغاز مرحلة اولى.pdf")],
          ["الكيمياء العضوية", require("../analytics1/الكيمياء العضوية.pdf")],
          ["الكيمياء التحليلية", require("../analytics1/الكيمياء التحليلية.pdf")],
          ["الكيمياء العامة", require("../analytics1/الكيمياء العامة.pdf")],
          ["مختبر الكيمياء التحليلة", require("../analytics1/الكيمياء التحليلية.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["الكيمياء التحليلية", require("../analytics2/الكيمياء التحليلية.pdf")],
          ["الكيمياء العضوية", require("../analytics2/الكيمياء العضوية.pdf")],
          ["التحليل الالي", require("../analytics2/التحليل الآلي.pdf")],
          ["تقنية النفط و الغاز", require("../analytics2/Book (1).pdf")],
          ["مختبر التحليل الالي", require("../analytics2/ڪتاب التحليل الآلي (العملي).pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
    ],
  },
  {
    id: "oil",
    name: "قسم النفط",
    icon: "local-gas-station",
    color: "#B8650A",
    bg: "#FDEBC8",
    data: [
      {
        name: "الإنتاج والقياسات الحقلية",
        icon: "trending-up",
        stage1: [
          ["القياسات الحقلية", require("../production1/القياسات_الحقلية_س1_الغلاف_المحتويات_الملزمة.pdf")],
          ["تقنية انتاج", require("../production1/تقنية انتاج مرحلة اولى.pdf")],
          ["قياسات نقل ملكية", require("../production1/ملزمة قياسات المحدثة.pdf")],
          ["ورشة القياسات الحقلية", require("../production1/ورشة قياسات حقلية.pdf")],
          ["مختبر جيولوجيا", require("../production1/مختبر جيلوجيا.pdf")],
          ["ورشة الانتاج", require("../production1/ملزمة ورشة الانتاج مرحلة اولى.pdf")],
          ["ميكانيك الموائع", require("../production1/ميكانيك الموائع.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", ""],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["تقنية انتاج", require("../production2/Production Technology for second stage.pdf")],
          ["جس آبار", require("../production2/ملزمة جس الابار.pdf")],
          ["ورشة انتاج", require("../production2/مشبة الانتاج.pdf")],
          ["ورشة قياسات حقلية", require("../production2/ورشة قياسات حقلية.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
      {
        name: "ميكانيك أجهزة حفر",
        icon: "settings",
        stage1: [
          ["تقنية اجهزة حفر", require("../mdd1/تقنية اجهزة الحفر.pdf")],
          ["ميكانيك هندسي", require("../mdd1/الميكانيك الهندسي.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["تقنية اجهزة حفر", require("../mdd2/تقنية اجهزة الحفر.pdf")],
          ["تقنية محركات ديزل", require("../mdd2/محركات االثانية.pdf")],
          ["مقاومة مواد", require("../public2/مقاومة مواد.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
      {
        name: "حفر الآبار",
        icon: "vertical-align-bottom",
        stage1: [
          ["تقنية حفر", require("../drilling1/كتاب_تقنيه_حفر_الابار_النفطية_معهد_نفط_بغداد_م1_.pdf")],
          ["ملزمة ورشة الحفر", require("../drilling1/ملزمة ورشة الحفر.pdf")],
          ["سمنتة آبار", require("../drilling1/سمنتة_الآبار_اختصاص_حفر_الآبار2023.pdf")],
          ["السمنت عملي", require("../drilling1/السمنت_العملي_حفر_الابار_الأولى_1.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["تقنية حفر", require("../drilling2/كتاب_تقنية_حفر_الابار_النفطية_للمرحلة_الثانية_معهد_نفط_بغداد.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
    ],
  },
  {
    id: "electric",
    name: "قسم الكهرباء",
    icon: "bolt",
    color: "#6A3FA0",
    bg: "#E9DDF7",
    data: [
      {
        name: "القياس والسيطرة",
        icon: "tune",
        stage1: [
          ["الكترونيك تماثلي", require("../measurement1/الكترونيك تماثلي.pdf")],
          ["تقنية قياس", require("../measurement1/Measurement and Control Basics 3rd Edition.pdf")],
          ["اسس كهرباء", require("../measurement1/أسس كهرباء_قياس-أول.pdf")],
          ["قياسات ونقل ملكية", require("../measurement1/2_5192702914988082994.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["الالكترون الرقمي", require("../measurement2/الاكترون رقمي.pdf")],
          ["الاسس الكهربائية", require("../measurement2/اسس كهرباء-قياس ثاني.pdf")],
          ["الحاسبات", require("../measurement2/حاسبات ثاني.pdf")],
          ["العدادات و قياسات نقل الملكية", require("../measurement2/العدادات.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
      {
        name: "كهرباء معدات نفطية",
        icon: "bolt",
        stage1: [
          ["اسس كهرباء", require("../elect1/اسس كهرباء اول.pdf")],
          ["تقنية كهرباء", require("../elect1/تقنية كهرباء اول.pdf")],
          ["الكترون", require("../elect1/Analog and Digital Electronics_Electric of Oil Materials.pdf")],
          ["مختبر الالكترون", require("../elect1/Experiment Handbook_Analog.pdf")],
          ["مختبر المكائن", require("../elect1/Experiment Handbook_DC Machines.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [
          ["تقنية كهرباء", require("../elect2/تقنيةكهرباء ثاني-1.pdf")],
          ["الاسس", require("../elect2/الاسس -.pdf")],
          ["السلامة", require("../public2/كتاب السلامه.pdf")],
          ["الحقوق", require("../public2/الحقوق.pdf")],
          ["تقنية السيطرة", require("../public2/تقنية السيطرة الجديدة.pdf")],
        ],
      },
    ],
  },
  {
    id: "mechanic",
    name: "قسم الميكانيك",
    icon: "build",
    color: NAVY,
    bg: "#DDE6FB",
    data: [
      {
        name: "اللحام الغازي والكهربائي",
        icon: "whatshot",
        stage1: [
          ["تقنية اللحام", require("../welding1/تقنية اللحام.pdf")],
          ["ميكانيك هندسي", require("../welding1/ميكانيك هندسي.pdf")],
          ["علم المعادن", require("../welding1/علم المعادن .pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [],
      },
      {
        name: "المضخات والتوربينات",
        icon: "waves",
        stage1: [
          ["تقنية المضخات و الضاغطات", require("../pumps1/تقنية المضخات والضاغطات.pdf")],
          ["تقنية توربينات", require("../pumps1/تقنية التوربينات.pdf")],
          ["علم المعادن", require("../pumps1/علم المعادن .pdf")],
          ["ميكانيك هندسي", require("../pumps1/ميكانيك_هندسي_النسخة_النهائية14258397616672909941.pdf")],
          ["ميكانيك موائع", require("../pumps1/ملزمة ميكانيك الموائع 2019.pdf")],
          ["مختبر جريان موائع", require("../pumps1/ملزمة_مختبر_جريان_الموائع_كامله_.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [],
      },
      {
        name: "السلامة والصحة والبيئة",
        icon: "security",
        stage1: [
          ["تقنية الصحة و السلامة و البيئة", require("../hse1/تقنية الصحة والسلامة والبيئة.pdf")],
          ["تقنية اطفاء الحرائق", require("../hse1/تقنية إطفاء الحرائق.pdf")],
          ["علم المعادن", require("../hse1/علم المعادن .pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [],
      },
      {
        name: "ميكانيك معدات نفطية",
        icon: "build",
        stage1: [
          ["علم المعادن", require("../mmn1/علم المعادن .pdf")],
          ["تقنية معدات نفطية", require("../mmn1/تقنية معدات 1 جديد - Copy.pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [],
      },
      {
        name: "الخطوط والأنابيب",
        icon: "linear-scale",
        stage1: [
          ["علم المعادن", require("../tubes1/علم المعادن .pdf")],
          ["انكليزي", require("../public 1/English for oil industry ملزمة انكليزي 2025-2026.pdf")],
          ["رياضيات", require("../public 1/كتاب الرياضيات مرحلى اولى.pdf")],
          ["رسم هندسي", require("../public 1/الرسم الهندسي.pdf")],
          ["حاسوب", require("../public 1/computer1.pdf")],
          ["صناعة", require("../public 1/الصناعة النفطية.pdf")],
        ],
        stage2: [],
      },
    ],
  },
];

async function openPdf(src) {
  if (!src) return Alert.alert("غير متوفر", "ملف هذه المادة لم يُرفع بعد.");
  try {
    let uri;
    if (typeof src === "string") {
      // رابط إنترنت: ننزّله إلى ذاكرة التطبيق المؤقتة ثم نفتحه
      if (!/^https?:\/\//i.test(src))
        throw new Error("الرابط يجب أن يبدأ بـ https://");
      const dest = FileSystem.cacheDirectory + "doc_" + Date.now() + ".pdf";
      uri = (await FileSystem.downloadAsync(src, dest)).uri;
    } else {
      // ملف محلي من require
      const asset = Asset.fromModule(src);
      await asset.downloadAsync();
      uri = asset.localUri || asset.uri;
    }

    // تحويل المسار إلى content:// حتى يسمح أندرويد للبرامج الأخرى بقراءته
    const contentUri = await FileSystem.getContentUriAsync(uri);

    await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
      data: contentUri,
      type: "application/pdf",
      flags: 1, // منح البرنامج المختار صلاحية قراءة الملف
    });
  } catch (e) {
    console.log(e.message);
    Alert.alert("خطأ", String(e?.message || e));
  }
}

function Stage({ label, subjects, color, bg }) {
  return (
    <View style={{ marginBottom: 8 }}>
      <View style={s.stageHead}>
        <View style={[s.stageBadge, { backgroundColor: bg }]}>
          <Text style={[s.stageT, { color }]}>{label}</Text>
        </View>
        <View style={[s.stageLine, { backgroundColor: color }]} />
      </View>
      {subjects.length !== 0 ?
        subjects.map(([title, url]) => (
          <TouchableOpacity
            key={title}
            style={s.file}
            onPress={() => openPdf(url)}
            activeOpacity={0.8}>
            <View style={s.pdfBox}>
              <Icon name='picture-as-pdf' size={26} color='#D64545' />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.fileT}>{title}</Text>
              <Text style={s.fileS}>
                {url ? "PDF • اضغط للفتح" : "غير متوفر بعد"}
              </Text>
            </View>
            <Icon
              name={url ? "open-in-new" : "hourglass-empty"}
              size={22}
              color={url ? color : "#98A2B3"}
            />
          </TouchableOpacity>
        ))
      : <View style={s.emptySubjects}>
          <Icon name='menu-book' size={24} color='#98A2B3' />
          <Text style={s.emptySubjectsText}>ستتوفر باقي المناهج قريباً</Text>
        </View>
      }
    </View>
  );
}

function SubjectsSheet({ picked, onClose }) {
  const { dep, spec } = picked || {};
  return (
    <Modal
      visible={!!picked}
      transparent
      animationType='slide'
      onRequestClose={onClose}>
      <View style={s.overlay}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
        {picked && (
          <View style={s.sheet}>
            <View style={[s.sheetHead, { backgroundColor: dep.color }]}>
              <TouchableOpacity
                onPress={onClose}
                style={{ alignSelf: "flex-start" }}>
                <Icon name='close' size={26} color='#fff' />
              </TouchableOpacity>
              <View style={s.sheetIcon}>
                <Icon name={spec.icon} size={34} color={dep.color} />
              </View>
              <Text style={s.sheetTitle}>{spec.name}</Text>
              <Text style={s.sheetSub}>
                {dep.name} • {spec.stage1.length + spec.stage2.length} مواد
              </Text>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16 }}>
              <Stage
                label='المرحلة الأولى'
                subjects={spec.stage1}
                color={dep.color}
                bg={dep.bg}
              />
              <Stage
                label='المرحلة الثانية'
                subjects={spec.stage2}
                color={dep.color}
                bg={dep.bg}
              />
            </ScrollView>
          </View>
        )}
      </View>
    </Modal>
  );
}

export default function Curriculum() {
  const [picked, setPicked] = useState(null);
  return (
    <View style={{ flex: 1 }}>
      <SectionList
        sections={DEPARTMENTS}
        keyExtractor={(i) => i.name}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ padding: 14, paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section: d }) => (
          <View style={s.secHead}>
            <View style={[s.secIcon, { backgroundColor: d.bg }]}>
              <Icon name={d.icon} size={22} color={d.color} />
            </View>
            <Text style={[s.secName, { color: d.color }]}>{d.name}</Text>
            <View style={[s.line, { backgroundColor: d.color }]} />
          </View>
        )}
        renderItem={({ item, section: d }) => (
          <TouchableOpacity
            style={s.spec}
            onPress={() => setPicked({ dep: d, spec: item })}
            activeOpacity={0.8}>
            <View style={[s.specIcon, { backgroundColor: d.bg }]}>
              <Icon name={item.icon} size={22} color={d.color} />
            </View>
            <Text style={s.specName}>{item.name}</Text>
            <Icon name='chevron-left' size={22} color='#98A2B3' />
          </TouchableOpacity>
        )}
      />
      <SubjectsSheet picked={picked} onClose={() => setPicked(null)} />
    </View>
  );
}

const s = StyleSheet.create({
  secHead: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },
  secIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  secName: { fontSize: 17, fontWeight: "800" },
  line: { flex: 1, height: 2, borderRadius: 1, marginRight: 12, opacity: 0.35 },
  spec: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  specIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  specName: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#1B1B1B",
    textAlign: "right",
  },

  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)" },
  sheet: {
    maxHeight: "80%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    overflow: "hidden",
  },
  sheetHead: {
    alignItems: "center",
    paddingTop: 14,
    paddingBottom: 18,
    paddingHorizontal: 16,
  },
  sheetIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  sheetTitle: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },
  sheetSub: { color: "rgba(255,255,255,0.85)", marginTop: 2 },
  stageHead: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 10,
    marginTop: 4,
  },
  stageBadge: { borderRadius: 12, paddingVertical: 5, paddingHorizontal: 14 },
  stageT: { fontWeight: "800", fontSize: 14 },
  stageLine: {
    flex: 1,
    height: 2,
    borderRadius: 1,
    marginRight: 10,
    opacity: 0.3,
  },
  file: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#F4F6FB",
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
  },
  pdfBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#FDECEC",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  emptySubjects: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 28,
    gap: 8,
  },

  emptySubjectsText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#98A2B3",
    textAlign: "center",
  },
  fileT: { fontSize: 15, fontWeight: "800", color: NAVY, textAlign: "right" },
  fileS: { color: "#667085", marginTop: 2, textAlign: "right" },
});
