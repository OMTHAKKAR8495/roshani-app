import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Which command in Autodesk AutoCAD is used to create a parallel line or concentric curve?",
    options: ["TRIM", "OFFSET", "FILLET", "EXTEND"],
    correct: 1,
  },
  {
    id: 2,
    question: "In Revit BIM, what element category is used to define structural floor slabs and foundations?",
    options: ["Walls", "Floors / Structural Foundations", "Windows", "Ceilings"],
    correct: 1,
  },
  {
    id: 3,
    question: "What does parametric modelling in Autodesk Inventor allow designers to do?",
    options: ["Draw freehand sketches", "Link dimensions and parameters to update models automatically", "Render high-resolution videos", "Export directly to web HTML"],
    correct: 1,
  },
];

export default function QuizScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const q = QUIZ_QUESTIONS[currentIndex];

  const handleSelect = (idx) => {
    setSelectedOption(idx);
  };

  const handleNext = () => {
    if (selectedOption === null) {
      Alert.alert('Select Option', 'Please select an answer before proceeding.');
      return;
    }
    if (selectedOption === q.correct) {
      setScore(score + 1);
    }
    setSelectedOption(null);
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>Interactive CAD &amp; BIM Quiz</Text>
      <Text style={styles.headerSubtitle}>Test your technical knowledge and get instant score calculation.</Text>

      {!quizFinished ? (
        <View style={styles.card}>
          <Text style={styles.progress}>Question {currentIndex + 1} of {QUIZ_QUESTIONS.length}</Text>
          <Text style={styles.question}>{q.question}</Text>

          {q.options.map((opt, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.optionBtn, selectedOption === idx && styles.optionSelected]}
              onPress={() => handleSelect(idx)}
            >
              <Text style={[styles.optionText, selectedOption === idx && styles.optionTextSelected]}>{opt}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
            <Text style={styles.nextBtnText}>{currentIndex + 1 === QUIZ_QUESTIONS.length ? 'Finish Quiz' : 'Next Question →'}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={[styles.card, { alignItems: 'center', paddingVertical: 40 }]}>
          <Text style={styles.resultTitle}>Quiz Completed! 🎉</Text>
          <Text style={styles.scoreText}>Your Score: {score} / {QUIZ_QUESTIONS.length}</Text>
          <Text style={styles.resultSub}>{score === QUIZ_QUESTIONS.length ? 'Outstanding! Expert level CAD & BIM knowledge.' : 'Good effort! Review the module notes to improve.'}</Text>

          <TouchableOpacity style={[styles.nextBtn, { width: '100%', marginTop: 20 }]} onPress={() => { setCurrentIndex(0); setScore(0); setQuizFinished(false); }}>
            <Text style={styles.nextBtnText}>Retake Quiz</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F0E4', padding: 16 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginTop: 10, marginBottom: 4 },
  headerSubtitle: { color: '#666666', fontSize: 13, marginBottom: 16 },
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  progress: { color: '#C96B50', fontSize: 12, fontWeight: '800', marginBottom: 8 },
  question: { fontSize: 18, fontWeight: '700', color: '#003B3B', marginBottom: 20, lineHeight: 24 },
  optionBtn: { borderWidth: 1, borderColor: '#DDDDDD', borderRadius: 10, padding: 14, marginBottom: 10, backgroundColor: '#FAFAFA' },
  optionSelected: { backgroundColor: '#003B3B', borderColor: '#003B3B' },
  optionText: { fontSize: 15, color: '#333333', fontWeight: '600' },
  optionTextSelected: { color: '#FFFFFF' },
  nextBtn: { backgroundColor: '#C96B50', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 16 },
  nextBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  resultTitle: { fontSize: 24, fontWeight: '800', color: '#003B3B', marginBottom: 10 },
  scoreText: { fontSize: 32, fontWeight: '900', color: '#C96B50', marginBottom: 12 },
  resultSub: { textAlign: 'center', color: '#666', fontSize: 14, lineHeight: 20 },
});
