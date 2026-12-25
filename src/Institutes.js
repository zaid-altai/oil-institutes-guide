/** @format */

import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Linking,
} from "react-native";
import { MaterialIcons as Icon } from "@expo/vector-icons";

const NAVY = "#0B2A5B",
  GOLD = "#F2A900";

// استبدل كل url برابط موقع المعهد الحقيقي
const INSTITUTES = [
  {
    id: "baiji",
    name: "معهد نفط بيجي",
    location: "بيجي - صلاح الدين",
    image: require("../images/baigy.jpg"),
    url: "https://otibaiji.oil.gov.iq/",
    loUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B9%D9%87%D8%AF+%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D9%86%D9%81%D8%B7%D9%8A%2F%D8%A8%D9%8A%D8%AC%D9%8A%E2%80%AD/@34.9989638,43.4735108,18z/data=!4m6!3m5!1s0x1553c3a8864fe40d:0x3b34a15bb2dedbcf!8m2!3d34.9989484!4d43.4739024!16s%2Fg%2F11gxjx1xwk?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    id: "kirkuk",
    name: "معهد نفط كركوك",
    location: "كركوك",
    image: require("../images/kirkuk.jpg"),
    url: "",
    loUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B9%D9%87%D8%AF+%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D9%86%D9%81%D8%B7%D9%8A+%D9%83%D8%B1%D9%83%D9%88%D9%83%E2%80%AD/@35.4938812,44.3715236,17z/data=!3m1!4b1!4m6!3m5!1s0x1554d5d0dc4df8ed:0x8a0855fe87461848!8m2!3d35.4938769!4d44.3689487!16s%2Fg%2F1hdzfvcm6?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    id: "basra",
    name: "معهد نفط البصرة",
    location: "البصرة",
    image: require("../images/basra.jpg"),
    url: "https://bsroti.edu.iq/",
    loUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B9%D9%87%D8%AF+%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D9%86%D9%81%D8%B7%D9%8A+%2F+%D8%A7%D9%84%D8%A8%D8%B5%D8%B1%D8%A9%E2%80%AD/@30.522462,47.807023,17z/data=!3m1!4b1!4m6!3m5!1s0x3fc499b322111403:0xe02d0d0de9d37186!8m2!3d30.5224574!4d47.8044481!16s%2Fg%2F1tfpn59j?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    id: "maysan",
    name: "معهد نفط ميسان",
    location: "ميسان",
    image: require("../images/mesan.jpg"),
    url: "",
    loUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B9%D9%87%D8%AF+%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D9%86%D9%81%D8%B7%D9%8A%2F+%D9%85%D9%8A%D8%B3%D8%A7%D9%86%E2%80%AD/@31.815942,47.1701374,17z/data=!3m1!4b1!4m6!3m5!1s0x3fe7ebd3c1f46955:0x7ef2f1901c8a3c3!8m2!3d31.8159375!4d47.1675625!16s%2Fg%2F11trxddnv4?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  },
  {
    id: "baghdad",
    name: "معهد نفط بغداد",
    location: "بغداد",
    image: require("../images/baghdad.jpg"),
    url: "https://bagoti.edu.iq/index.php",
    loUrl:
      "https://www.google.com/maps/place/%D9%85%D8%B9%D9%87%D8%AF+%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8+%D8%A7%D9%84%D9%86%D9%81%D8%B7%D9%8A+%2F+%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF%E2%80%AD/@33.3703108,44.3989661,17z/data=!3m1!4b1!4m6!3m5!1s0x1557787e378c36c7:0xaf94438dd135033e!8m2!3d33.3703063!4d44.3963912!16s%2Fg%2F11c57jn1wv?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  },
];

function Card({ item }) {
  return (
    <View style={s.card}>
      <View style={s.imgBox}>
        <Image source={item.image} style={s.img} resizeMode='cover' />
        <View style={s.nameBar}>
          <Text style={s.name}>{item.name}</Text>
        </View>
      </View>

      <View style={s.body}>
        <View style={s.locRow}>
          <Icon name='place' size={18} color={GOLD} />
          <Text style={s.loc}>{item.location}</Text>
        </View>
        <TouchableOpacity
          style={{ ...s.btn, backgroundColor: item.url === "" ? "gray" : NAVY }}
          activeOpacity={0.85}
          disabled={item.url === "" ? true : false}
          onPress={() => Linking.openURL(item.url).catch(() => {})}>
          <Text style={s.btnT}>عرض التفاصيل</Text>
          <Icon name='open-in-new' size={20} color='#fff' />
        </TouchableOpacity>

        <TouchableOpacity
          style={s.btn}
          activeOpacity={0.85}
          onPress={() => Linking.openURL(item.loUrl).catch(() => {})}>
          <Text style={s.btnT}>عرض الموقع</Text>
          <Icon name='place' size={20} color='#fff' />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function Institutes() {
  return (
    <FlatList
      data={INSTITUTES}
      keyExtractor={(i) => i.id}
      contentContainerStyle={{ padding: 14 }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <Card item={item} />}
    />
  );
}

const s = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  imgBox: { height: 180, backgroundColor: NAVY },
  img: { width: "100%", height: "100%" },
  nameBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  name: { color: "#fff", fontSize: 19, fontWeight: "800", textAlign: "right" },
  body: { padding: 14 },
  locRow: { flexDirection: "row-reverse", alignItems: "center" },
  loc: { color: "#344054", fontWeight: "600", marginRight: 6 },
  btn: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: NAVY,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 14,
  },
  btnT: { color: "#fff", fontWeight: "800", marginLeft: 8 },
});
