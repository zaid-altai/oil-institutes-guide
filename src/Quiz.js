/** @format */

import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  ScrollView,
  Modal,
} from "react-native";
import BANK from "./questionsBank";
import AsyncStorage from "@react-native-async-storage/async-storage";

// خلط الأسئلة عشوائياً
const shuffle = (array) => {
  const arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
};

// اختيار 10 أسئلة عشوائية
const getRandomQuestions = () => shuffle(BANK).slice(0, 10);

// مفتاح واحد في التخزين المحلي يحمل كل التقدم
const KEY = "quizProgress";

export default function Quiz({ save, storagedFinished, setFinished }) {
  console.log("save", save);
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  // عند الفتح: استرجع التقدم المحفوظ، وإلا ابدأ جولة جديدة
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        const saved = raw ? JSON.parse(raw) : null;

        if (saved && !saved.finished && saved.questions?.length) {
          setQuestions(saved.questions);
          setCurrentIndex(saved.index);
          setScore(saved.score);
        } else {
          const q = getRandomQuestions();
          setQuestions(q);
          save({ questions: q, index: 0, score: 0, finished: false });
        }
      } catch (e) {
        setQuestions(getRandomQuestions());
      }
      setLoading(false);
    })();
  }, []);

  // ننتظر انتهاء القراءة من التخزين قبل رسم أي شيء
  if (loading || !questions.length) return <View style={styles.container} />;

  const currentQuestion = questions[currentIndex];

  const correctAnswer = Object.keys(currentQuestion.opts).find(
    (key) => currentQuestion.opts[key][1] === true,
  );

  const progress = ((currentIndex + 1) / questions.length) * 100;

  // اختيار الإجابة (في الحالة فقط، والحفظ يتم عند الضغط على "التالي")
  const handleAnswer = (option) => {
    if (selected !== null) return;

    setSelected(option);

    if (option === correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  // الانتقال للسؤال التالي مع حفظ التقدم
  const nextQuestion = (save) => {
    if (currentIndex === questions.length - 1) {
      setFinished(true);
      save({ questions, index: currentIndex, score, finished: true });
      return;
    }

    const idx = currentIndex + 1;
    setCurrentIndex(idx);
    setSelected(null);
    save({ questions, index: idx, score, finished: false });
  };

  // إعادة الاختبار بأسئلة جديدة
  const restartQuiz = () => {
    const q = getRandomQuestions();
    setQuestions(q);
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
    save({ questions: q, index: 0, score: 0, finished: false });
  };

  // تحديد لون الخيار
  const getOptionStyle = (option) => {
    if (selected === null) return styles.option;

    if (option === correctAnswer) {
      return [styles.option, styles.correctOption];
    }

    if (option === selected) {
      return [styles.option, styles.wrongOption];
    }

    return [styles.option, styles.disabledOption];
  };

  // شاشة النتيجة النهائية
  if (storagedFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <Modal
        visible
        animationType='fade'
        statusBarTranslucent
        onRequestClose={restartQuiz}>
        <View style={styles.fullResult}>
          <View style={styles.resultCard}>
            <Text style={styles.resultIcon}>🏆</Text>

            <Text style={styles.resultTitle}>انتهى الاختبار!</Text>

            <Text style={styles.resultSubtitle}>
              أحسنت! هذه هي نتيجتك النهائية
            </Text>

            <Text style={styles.finalScore}>
              {score} / {questions.length}
            </Text>

            <Text style={styles.percentage}>{percentage}%</Text>

            <View style={styles.resultInfo}>
              <View style={styles.resultItem}>
                <Text style={styles.resultNumber}>{score}</Text>
                <Text style={styles.resultLabel}>إجابة صحيحة</Text>
              </View>

              <View style={styles.resultDivider} />

              <View style={styles.resultItem}>
                <Text style={styles.resultNumber}>
                  {questions.length - score}
                </Text>
                <Text style={styles.resultLabel}>إجابة خاطئة</Text>
              </View>
            </View>
            <Pressable style={styles.restartButton} onPress={restartQuiz}>
              <Text style={styles.restartText}>إعادة الاختبار ↻</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>اختبر معلوماتك</Text>
        <Text style={styles.headerSubtitle}>
          ركّز جيداً واختر الإجابة الصحيحة
        </Text>
      </View>

      {/* Progress */}
      <View style={styles.progressSection}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            السؤال {currentIndex + 1} من {questions.length}
          </Text>

          <Text style={styles.progressText}>{Math.round(progress)}%</Text>
        </View>

        <View style={styles.progressBackground}>
          <View style={[styles.progressBar, { width: `${progress}%` }]} />
        </View>
      </View>

      {/* Score */}
      <View style={styles.scoreCard}>
        <Text style={styles.scoreLabel}>النقاط الحالية</Text>
        <Text style={styles.scoreValue}>⭐ {score}</Text>
      </View>

      {/* Question */}
      <View style={styles.questionCard}>
        <Text style={styles.questionNumber}>QUESTION {currentIndex + 1}</Text>

        <Text style={styles.questionText}>{currentQuestion.q}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        <Text style={styles.optionsTitle}>اختر الإجابة:</Text>

        {Object.entries(currentQuestion.opts).map(([key, value], index) => {
          const isCorrect = key === correctAnswer;
          const isWrong = key === selected && !isCorrect;

          return (
            <Pressable
              key={key}
              disabled={selected !== null}
              onPress={() => handleAnswer(key)}
              style={getOptionStyle(key)}>
              <View style={styles.optionContent}>
                <View
                  style={[
                    styles.optionNumber,
                    isCorrect && selected !== null ? styles.correctNumber
                    : isWrong ? styles.wrongNumber
                    : null,
                  ]}>
                  <Text style={styles.optionNumberText}>
                    {String.fromCharCode(65 + index)}
                  </Text>
                </View>

                <Text style={styles.optionText}>{value[0]}</Text>

                {selected !== null && isCorrect && (
                  <Text style={styles.feedbackIcon}>✓</Text>
                )}

                {isWrong && <Text style={styles.feedbackIcon}>✕</Text>}
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Feedback */}
      {selected !== null && (
        <View
          style={[
            styles.feedbackCard,
            selected === correctAnswer ?
              styles.correctFeedback
            : styles.wrongFeedback,
          ]}>
          <Text style={styles.feedbackTitle}>
            {selected === correctAnswer ?
              "إجابة صحيحة! أحسنت 🎉"
            : "إجابة خاطئة! حاول في السؤال القادم"}
          </Text>

          {selected !== correctAnswer && (
            <Text style={styles.feedbackSubtitle}>
              الإجابة الصحيحة هي: {currentQuestion.opts[correctAnswer][0]}
            </Text>
          )}
        </View>
      )}

      {/* Next Button */}
      {selected !== null && (
        <Pressable style={styles.nextButton} onPress={() => nextQuestion(save)}>
          <Text style={styles.nextButtonText}>
            {currentIndex === questions.length - 1 ?
              "عرض النتيجة"
            : "السؤال التالي ←"}
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    marginBottom: 25,
    marginTop: 15,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#172B4D",
    textAlign: "right",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#8792A5",
    marginTop: 7,
    textAlign: "right",
  },

  progressSection: {
    marginBottom: 20,
  },

  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  progressText: {
    fontSize: 13,
    color: "#65748B",
    fontWeight: "600",
  },

  progressBackground: {
    height: 9,
    backgroundColor: "#E1E6EF",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    backgroundColor: "#3976DB",
    borderRadius: 10,
  },

  scoreCard: {
    backgroundColor: "#EAF1FF",
    padding: 15,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  scoreLabel: {
    fontSize: 14,
    color: "#3B5F9C",
    fontWeight: "600",
  },

  scoreValue: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#245BB5",
  },

  questionCard: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 18,
    marginBottom: 25,
    elevation: 2,
  },

  questionNumber: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#3976DB",
    letterSpacing: 1,
    marginBottom: 15,
  },

  questionText: {
    fontSize: 19,
    lineHeight: 32,
    color: "#172B4D",
    fontWeight: "bold",
    textAlign: "right",
  },

  optionsContainer: {
    gap: 12,
  },

  optionsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#34445D",
    textAlign: "right",
    marginBottom: 5,
  },

  option: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
    borderWidth: 1.5,
    borderColor: "#E5E9F0",
  },

  optionContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  optionNumber: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EDF2FA",
    alignItems: "center",
    justifyContent: "center",
  },

  optionNumberText: {
    color: "#45658F",
    fontWeight: "bold",
    fontSize: 14,
  },

  optionText: {
    flex: 1,
    color: "#34445D",
    fontSize: 15,
    textAlign: "right",
    lineHeight: 24,
  },

  correctOption: {
    backgroundColor: "#E5F7EC",
    borderColor: "#28A765",
  },

  wrongOption: {
    backgroundColor: "#FDEAEA",
    borderColor: "#E34D4D",
  },

  disabledOption: {
    opacity: 0.55,
  },

  correctNumber: {
    backgroundColor: "#28A765",
  },

  wrongNumber: {
    backgroundColor: "#E34D4D",
  },

  feedbackIcon: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#238A50",
  },

  feedbackCard: {
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
  },

  correctFeedback: {
    backgroundColor: "#E5F7EC",
  },

  wrongFeedback: {
    backgroundColor: "#FDEAEA",
  },

  feedbackTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#34445D",
    textAlign: "right",
  },

  feedbackSubtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#A33F3F",
    textAlign: "right",
  },

  nextButton: {
    backgroundColor: "#3976DB",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
    elevation: 3,
  },

  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  fullResult: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    justifyContent: "center",
    padding: 20,
  },
  resultCard: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 22,
    alignItems: "center",
    elevation: 3,
  },
  resultIcon: {
    fontSize: 55,
    marginBottom: 15,
  },

  resultTitle: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#172B4D",
  },

  resultSubtitle: {
    color: "#8792A5",
    fontSize: 14,
    marginTop: 10,
  },

  finalScore: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#3976DB",
    marginTop: 25,
  },

  percentage: {
    fontSize: 20,
    color: "#28A765",
    fontWeight: "bold",
    marginTop: 5,
  },

  resultInfo: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    backgroundColor: "#F4F6FA",
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
  },

  resultItem: {
    alignItems: "center",
    flex: 1,
  },

  resultNumber: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#172B4D",
  },

  resultLabel: {
    fontSize: 12,
    color: "#8792A5",
    marginTop: 5,
  },

  resultDivider: {
    width: 1,
    backgroundColor: "#DDE2EB",
  },

  restartButton: {
    backgroundColor: "#3976DB",
    width: "100%",
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 25,
  },

  restartText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
