/** @format */

import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
  Image,
} from "react-native";

export default function About() {
  const socialLinks = [
    {
      name: "facebook",
      username: "zaid altai",
      icon: "f",
      color: "#0029f7",
      url: "https://www.facebook.com/zaid.altai.150912?rdid=QVHRdZyvyoUQyhav&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1Cxf95fEtq%2F#",
    },
    {
      name: "instagram",
      username: "zaidaltai5",
      icon: "i",
      color: "#c03418",
      url: "https://www.instagram.com/zaidaltai5?igsh=ZGoxZ3ExY3hkY3Z0",
    },
    {
      name: "whatsApp",
      username: "55.z.5",
      icon: "w",
      color: "#0acf35",
      url: "https://api.whatsapp.com/send/?phone=+9647870020515&text&type=phone_number&app_absent=0",
    },
  ];

  const openLink = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("Cannot open link:", error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle='dark-content' backgroundColor='#F5F7FB' />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>حول التطبيق</Text>
          <Text style={styles.subtitle}>تعرف على التطبيق ورؤيته والمطوّر</Text>
        </View>

        {/* App Identity */}
        <View style={styles.appCard}>
          <View style={styles.appIcon}>
            <Text style={styles.appIconText}>📚</Text>
          </View>

          <Text style={styles.appName}>دليل معاهد النفط في العراق</Text>
          <Text style={styles.appDescription}>رفيقك في رحلتك التعليمية</Text>

          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>الإصدار 1.0.0</Text>
          </View>
        </View>

        {/* Vision */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>رؤية التطبيق</Text>
            <View style={styles.headingIcon}>
              <Text style={styles.headingEmoji}>🎯</Text>
            </View>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.paragraph}>
              نسعى إلى توفير بيئة تعليمية رقمية متكاملة تسهّل على الطلبة الوصول
              إلى المناهج والمواد الدراسية والمصادر التعليمية في مكان واحد.
            </Text>

            <Text style={styles.paragraph}>
              نهدف إلى جعل العملية التعليمية أكثر تنظيماً وسهولة، من خلال توظيف
              التكنولوجيا لتقديم تجربة تعليمية مفيدة ومتاحة للطلبة في أي وقت.
            </Text>
          </View>
        </View>

        {/* Developer */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>مطور التطبيق</Text>
            <View style={styles.headingIcon}>
              <Text style={styles.headingEmoji}>👨‍💻</Text>
            </View>
          </View>

          <View style={styles.developerCard}>
            <View style={styles.developerAvatar}>
              <Image
                source={require("../images/me.jpg")}
                style={styles.developerImage}
              />
            </View>

            <Text style={styles.developerName}>زيد حازم الطائي</Text>

            <Text style={styles.developerRole}>مطور تطبيقات وبرمجيات</Text>

            <Text style={styles.developerBio}>
              مهتم بتطوير الحلول الرقمية والتطبيقات التي تسهم في تسهيل
              حياة المستخدمين.
            </Text>
          </View>
        </View>

        {/* Social Media */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>تواصل مع المطور</Text>
            <View style={styles.headingIcon}>
              <Text style={styles.headingEmoji}>🌐</Text>
            </View>
          </View>

          <View style={styles.socialCard}>
            {socialLinks.map((item, index) => (
              <TouchableOpacity
                key={item.name}
                style={styles.socialItem}
                activeOpacity={0.7}
                onPress={() => openLink(item.url)}>
                <View
                  style={[styles.socialIcon, { backgroundColor: item.color }]}>
                  <Text style={styles.socialIconText}>{item.icon}</Text>
                </View>

                <View style={styles.socialInfo}>
                  <Text style={styles.socialName}>{item.name}</Text>
                  <Text style={styles.socialUsername}>{item.username}</Text>
                </View>

                <Text style={styles.arrow}>↗</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>صُنع بكل شغف ❤️ لخدمة التعليم</Text>

          <Text style={styles.copyright}>جميع الحقوق محفوظة</Text>
          <Text style={styles.copyright}>© {new Date().getFullYear()}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    marginTop: 12,
    marginBottom: 23,
    alignItems: "flex-end",
  },
  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172B4D",
  },
  subtitle: {
    fontSize: 13,
    color: "#8491A5",
    marginTop: 6,
  },
  appCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 25,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#172B4D",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  appIcon: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: "#E8F0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  appIconText: {
    fontSize: 37,
  },
  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#172B4D",
    marginTop: 13,
  },
  appDescription: {
    color: "#8491A5",
    fontSize: 13,
    marginTop: 5,
  },
  versionBadge: {
    backgroundColor: "#EAF1FF",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  versionText: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "700",
  },
  section: {
    marginTop: 27,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 13,
    gap: 9,
  },
  headingIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#E8F0FF",
    justifyContent: "center",
    alignItems: "center",
  },
  headingEmoji: {
    fontSize: 17,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172B4D",
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 17,
  },
  paragraph: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 26,
    textAlign: "right",
    marginBottom: 10,
  },
  developerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 23,
    alignItems: "center",
  },
  developerAvatar: {
    width: 76,
    height: 76,
    borderRadius: 25,
    backgroundColor: "#E8F0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  developerAvatarText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#2563EB",
  },
  developerName: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172B4D",
    marginTop: 13,
  },
  developerRole: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 5,
  },
  developerBio: {
    color: "#8491A5",
    fontSize: 13,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 12,
  },
  socialCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 15,
  },
  socialItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    gap: 12,
  },
  socialIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  socialIconText: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "800",
  },
  socialInfo: {
    flex: 1,
  },
  socialName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172B4D",
  },
  socialUsername: {
    color: "#8491A5",
    fontSize: 12,
    marginTop: 4,
  },
  arrow: {
    color: "#9AA6B6",
    fontSize: 21,
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
  },
  footerText: {
    color: "#526078",
    fontSize: 13,
    fontWeight: "700",
  },
  copyright: {
    color: "#A0AABA",
    fontSize: 11,
    marginTop: 9,
  },
  developerAvatar: {
    width: 85,
    height: 85,
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: "#E8F0FF",
  },

  developerImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
