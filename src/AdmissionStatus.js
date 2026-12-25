/** @format */

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import MCI from "@expo/vector-icons/MaterialCommunityIcons";
import { getAdmission, getLink } from "./firebase";
const NAVY = "#102E5B";
const GOLD = "#F4AE00";

export default function AdmissionStatus() {
  const [admission, setAdmission] = useState(false);
  const [link, setLink] = useState(null);
  const openLink = () => {
    if (link) Linking.openURL(link);
  };
  useEffect(() => {
    try {
      const getAdm = async () => {
        setAdmission(await getAdmission());
        console.log(admission);
      };
      const getL = async () => {
        setLink(await getLink());
        console.log(admission);
      };
      getAdm();
      getL();
    } catch (error) {
      console.log(error.message);
    }
  }, []);
  const color = admission ? "#21C47A" : "#F05A55";

  return (
    <View style={styles.card}>
      {/* Decorative circles */}
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <View style={styles.container}>
        {/* Icon */}
        <View style={styles.visual}>
          <View style={styles.iconCircle}>
            <MCI name='file-document-outline' size={55} color={GOLD} />
          </View>

          <View style={[styles.stateIcon, { backgroundColor: color }]}>
            <Ionicons
              name={admission ? "checkmark" : "close"}
              size={23}
              color='#fff'
            />
          </View>
        </View>

        {/* Information */}
        <View style={styles.info}>
          <View style={styles.header}>
            <Text style={styles.headerText}>حالة التقديم</Text>
            <Ionicons name='megaphone' size={20} color={GOLD} />
          </View>

          <Text style={styles.title}>
            {admission ? "تم فتح التقديم" : "التقديم على المعاهد"}
          </Text>

          <View style={styles.statusRow}>
            <View style={[styles.dot, { backgroundColor: color }]} />
            <Text style={[styles.status, { color }]}>
              {admission ? "التقديم متاح حالياً" : "مغلق حالياً"}
            </Text>
          </View>

          <Text style={styles.description}>
            {admission ?
              "يمكنك الآن التقديم على المعاهد النفطية"
            : "عند فتح التقديم سيتم إشعارك هنا"}
          </Text>

          {admission && (
            <TouchableOpacity
              style={styles.button}
              onPress={openLink}
              activeOpacity={0.8}
              disabled={!link}>
              <Ionicons name='open-outline' size={19} color={NAVY} />
              <Text style={styles.buttonText}>رابط التقديم</Text>
              <Ionicons name='arrow-back' size={18} color={NAVY} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Gold bottom accent */}
      <View style={styles.bottomLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: NAVY,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: GOLD,
    padding: 16,
    marginTop: 10,
    overflow: "hidden",
    elevation: 5,
    shadowColor: NAVY,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  circle1: {
    position: "absolute",
    width: 190,
    height: 190,
    borderRadius: 100,
    backgroundColor: "#183C70",
    top: -65,
    left: -65,
  },

  circle2: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 100,
    backgroundColor: "#173769",
    bottom: -80,
    right: 80,
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  visual: {
    width: 105,
    height: 125,
    alignItems: "center",
    justifyContent: "center",
  },

  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 45,
    backgroundColor: "#193D70",
    borderWidth: 2,
    borderColor: "#DDAA30",
    alignItems: "center",
    justifyContent: "center",
  },

  stateIcon: {
    position: "absolute",
    bottom: 5,
    right: 0,
    width: 34,
    height: 34,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: NAVY,
    alignItems: "center",
    justifyContent: "center",
  },

  info: {
    flex: 1,
    alignItems: "flex-end",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 9,
  },

  headerText: {
    color: GOLD,
    fontSize: 14,
    fontWeight: "bold",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    textAlign: "right",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 7,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 20,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
  },

  status: {
    fontSize: 13,
    fontWeight: "bold",
  },

  description: {
    color: "#D1D9E8",
    fontSize: 11,
    marginTop: 8,
    textAlign: "right",
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: GOLD,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 13,
    marginTop: 12,
    alignSelf: "stretch",
  },

  buttonText: {
    color: NAVY,
    fontSize: 14,
    fontWeight: "bold",
  },

  bottomLine: {
    position: "absolute",
    bottom: 0,
    left: 20,
    width: 65,
    height: 3,
    backgroundColor: GOLD,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
  },
});
