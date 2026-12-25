/** @format */

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar as RNBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { Ionicons } from "@expo/vector-icons";
import {
  useFonts,
  Cairo_500Medium,
  Cairo_700Bold,
  Cairo_800ExtraBold,
} from "@expo-google-fonts/cairo";
import AsyncStorage from "@react-native-async-storage/async-storage";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900",
  PAGE = "#F4F6FB"; // يطابق لون خلفية الشاشة
const W = Dimensions.get("window").width;
const TOP = RNBar.currentHeight || 30;
const WAVE = 46;
const H = 250 + TOP;
const IMG_W = W * 0.6; // الصورة تشغل 60% من اليمين فقط
const TEXT_W = W * 0.5; // النص على الكحلي الصافي فقط

export default function Hero({
  openMenu ,
  image = require("../images/Refinery-Panorama.png"),
}) {
  const [name, setName] = useState("");
  useEffect(() => {
    const getName = async () => {
      try {
        const user = JSON.parse(await AsyncStorage.getItem("user"));
        setName(user.name);
      } catch (error) {
        console.log(error);
      }
    };
    getName();
  }, []);
  const [loaded] = useFonts({
    Cairo_500Medium,
    Cairo_700Bold,
    Cairo_800ExtraBold,
  });
  if (!loaded) return <View style={{ height: H, backgroundColor: NAVY }} />;

  return (
    <View style={{ height: H, backgroundColor: NAVY, overflow: "hidden" }}>
      {/* الصورة في الجهة اليمنى فقط */}
      <Image
        source={image}
        resizeMode='cover'
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: IMG_W,
          height: H,
        }}
      />

      {/* تلاشي ناعم: كحلي صافٍ عند حافة الصورة اليسرى ← الصورة كاملة عند اليمين */}
      <LinearGradient
        pointerEvents='none'
        colors={[
          "rgba(11,42,91,1)",
          "rgba(11,42,91,1)",
          "rgba(11,42,91,0.85)",
          "rgba(11,42,91,0.55)",
          "rgba(11,42,91,0.25)",
          "rgba(11,42,91,0.05)",
          "rgba(11,42,91,0)",
        ]}
        locations={[0, 0.2, 0.35, 0.5, 0.68, 0.85, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: IMG_W,
          height: H,
        }}
      />

      {/* تعتيم خفيف في الأعلى لوضوح الأيقونات */}
      <LinearGradient
        pointerEvents='none'
        colors={["rgba(11,42,91,0.6)", "rgba(11,42,91,0)"]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 110 }}
      />

      <View style={{ paddingTop: TOP + 10, paddingHorizontal: 20 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
          <TouchableOpacity onPress={openMenu}>
            <Ionicons name='menu' size={34} color='#fff' />
          </TouchableOpacity>
        </View>

        {/* العنوان على الكحلي الصافي، بحافة يمنى واحدة لكل العناصر */}
      <View style={{ width: TEXT_W, alignSelf: "flex-start", marginTop: 16 }}>
  {/* شارة التحية */}
  {!!name && (
    <View
      style={{
        alignSelf: "flex-end",
        maxWidth: "100%",
        backgroundColor: "rgba(242,169,0,0.16)",
        borderWidth: 1,
        borderColor: "rgba(242,169,0,0.65)",
        borderRadius: 20,
        paddingVertical: 3,
        paddingHorizontal: 14,
      }}>
      <Text
        numberOfLines={1}
        style={{ color: GOLD, fontSize: 15, fontFamily: "Cairo_700Bold", textAlign: "right", lineHeight: 28 }}>
        مرحباً{" "}
        <Text style={{ color: "#fff", fontFamily: "Cairo_800ExtraBold" }}>{name}</Text>
      </Text>
    </View>
  )}

  {/* العنوان */}
  <Text
    numberOfLines={1}
    adjustsFontSizeToFit
    style={{ color: "#fff", fontSize: 28, fontFamily: "Cairo_800ExtraBold", textAlign: "right", lineHeight: 42 }}>
    دليل معاهد
  </Text>
  <Text
    numberOfLines={1}
    adjustsFontSizeToFit
    style={{ color: GOLD, fontSize: 28, fontFamily: "Cairo_800ExtraBold", textAlign: "right", lineHeight: 42 }}>
    النفط في العراق
  </Text>

  <Svg width={90} height={15} style={{ alignSelf: "flex-end", marginTop: 6 }}>
    <Path d='M0 13 Q45 11 90 0 Q47 8 0 15 Z' fill={GOLD} />
  </Svg>
</View>
      </View>

      {/* المنحنى الأبيض الفاصل */}
      <Svg
        width={W}
        height={WAVE}
        style={{ position: "absolute", bottom: -1, left: 0 }}>
        <Path
          d={`M0 ${WAVE} L0 28 C${W * 0.1} 8 ${W * 0.3} 0 ${W * 0.5} 12 C${W * 0.72} 26 ${W * 0.88} 22 ${W} 8 L${W} ${WAVE} Z`}
          fill={PAGE}
        />
      </Svg>
    </View>
  );
}
