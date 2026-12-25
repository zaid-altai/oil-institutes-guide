/** @format */

import React, { cache, useEffect, useRef, useState } from "react";
import { View, Text, Animated, Easing, StyleSheet } from "react-native";
import { getNews } from "./firebase";
const NewsTicker = () => {
  const [index, setIndex] = useState(0);
  const [news, setNews] = useState([]);

  const translateY = useRef(new Animated.Value(35)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    try {
      const get = async () => {
        setNews(await getNews());
      };
      get();
    } catch (error) {
      console.log(error.message);
    }
  }, []);
  useEffect(() => {
    if (!news.length) return;

    let timeout;
    let active = true;

    const animateNews = () => {
      if (!active) return;

      translateY.setValue(35);
      opacity.setValue(0);

      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (!finished || !active) return;

        timeout = setTimeout(() => {
          Animated.parallel([
            Animated.timing(translateY, {
              toValue: -35,
              duration: 400,
              easing: Easing.in(Easing.cubic),
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 350,
              useNativeDriver: true,
            }),
          ]).start(({ finished }) => {
            if (!finished || !active) return;

            setIndex((prev) => (prev + 1) % news.length);
          });
        }, 3500);
      });
    };

    animateNews();

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [index, news.length]);

  // if (!news.length) return null;

  return (
    <View style={styles.container}>
      <View style={styles.label}>
        <View style={styles.liveDot} />
        <Text style={styles.labelText}>الأخبار</Text>
      </View>

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.newsWrapper,
            {
              opacity,
              transform: [{ translateY }],
            },
          ]}>
          <View style={styles.separator} />

          <Text style={styles.newsText} numberOfLines={1}>
            {news[index]?.title}
          </Text>
        </Animated.View>
      </View>

      <View style={styles.counter}>
        <Text style={styles.counterText}>
          {index + 1}/{news.length}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    overflow: "hidden",
    direction: "rtl",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  label: {
    height: "100%",
    backgroundColor: "#176B5B",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 7,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 10,
    backgroundColor: "#86EFAC",
  },

  labelText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    overflow: "hidden",
    paddingHorizontal: 10,
  },

  newsWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  separator: {
    width: 3,
    height: 22,
    backgroundColor: "#176B5B",
    borderRadius: 5,
  },

  newsText: {
    flex: 1,
    color: "#334155",
    fontSize: 12,
    fontWeight: "600",
  },
  counter: {
    paddingHorizontal: 9,
    borderLeftWidth: 1,
    borderLeftColor: "#E2E8F0",
    height: "60%",
    justifyContent: "center",
  },
  counterText: {
    color: "#64748B",
    fontSize: 10,
    fontWeight: "bold",
  },
});

export default NewsTicker;
