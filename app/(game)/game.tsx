import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, SafeAreaView, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, radius } from '../../constants/theme';
import { BoardGrid } from '../../components/board/BoardGrid';
import { TurnBanner } from '../../components/game/TurnBanner';
import { QuestionModal } from '../../components/game/QuestionModal';
import { AnswerModal } from '../../components/game/AnswerModal';
import { GuessModal } from '../../components/game/GuessModal';
import { ReconnectingOverlay } from '../../components/game/ReconnectingOverlay';
import { Button } from '../../components/ui/Button';
import { useGameStore } from '../../store/gameStore';
import { useGameSocket } from '../../hooks/useGameSocket';
import { BOARD_SIZES, BoardSize } from '../../constants/boardSizes';

export default function GameScreen() {
  const router = useRouter();
  const { send } = useGameSocket();

  const {
    board,
    eliminatedIds,
    currentTurn,
    turnPhase,
    lastQuestion,
    lastAnswer,
    status,
    myName,
    opponentName,
    mode,
    myCharacter,
    stats,
    handleServerEvent,
    setTurnPhase,
    incrementQuestion,
  } = useGameStore();

  const [bannerVisible, setBannerVisible] = useState(false);
  const [questionModalVisible, setQuestionModalVisible] = useState(false);
  const [guessModalVisible, setGuessModalVisible] = useState(false);
  const [askLoading, setAskLoading] = useState(false);
  const [guessLoading, setGuessLoading] = useState(false);
  const [answerLoading, setAnswerLoading] = useState(false);

  const boardSize = (board.length as BoardSize) in BOARD_SIZES
    ? (board.length as BoardSize)
    : 16;

  useEffect(() => {
    if (status === 'finished') {
      router.replace('/(game)/result');
    }
  }, [status, router]);

  useEffect(() => {
    setBannerVisible(true);
    const t = setTimeout(() => setBannerVisible(false), 3000);
    return () => clearTimeout(t);
  }, [currentTurn]);

  const isMyTurn = currentTurn === 'me';
  const isAnswering = turnPhase === 'answering' && !isMyTurn;

  const handleAskQuestion = (question: string) => {
    setAskLoading(true);
    if (mode === 'online') {
      send({ type: 'ASK_QUESTION', question });
    } else {
      handleServerEvent({ type: 'QUESTION_ASKED', question });
    }
    setTurnPhase('asking');
    incrementQuestion();
    setAskLoading(false);
    setQuestionModalVisible(false);
  };

  const handleAnswer = (answer: 'YES' | 'NO') => {
    setAnswerLoading(true);
    if (mode === 'online') {
      send({ type: 'ANSWER_QUESTION', answer });
    } else {
      handleServerEvent({ type: 'ANSWER_GIVEN', answer });
      handleServerEvent({ type: 'TURN_CHANGED', turn: 'YOU' });
    }
    setAnswerLoading(false);
  };

  const handleGuess = (character: { id: string }) => {
    setGuessLoading(true);
    if (mode === 'online') {
      send({ type: 'MAKE_GUESS', characterId: character.id });
    } else {
      const correct = character.id !== myCharacter?.id;
      handleServerEvent({ type: 'GUESS_MADE', characterId: character.id, correct });
    }
    setGuessLoading(false);
    setGuessModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container} testID="game-screen">
      <TurnBanner
        isMyTurn={isMyTurn}
        myName={myName}
        opponentName={opponentName}
        visible={bannerVisible}
      />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.opponentLabel}>{opponentName}</Text>
          <Text style={styles.eliminatedCount}>
            {eliminatedIds.length} eliminated
          </Text>
        </View>
        <View style={styles.turnIndicator}>
          <View style={[styles.turnDot, isMyTurn && styles.turnDotActive]} />
          <Text style={[styles.turnText, isMyTurn && styles.turnTextActive]}>
            {isMyTurn ? 'Your turn' : "Their turn"}
          </Text>
        </View>
      </View>

      {/* Question/Answer banner */}
      {lastQuestion && (
        <View style={styles.questionBanner}>
          <Text style={styles.questionText} numberOfLines={2}>
            Q: {lastQuestion}
          </Text>
          {lastAnswer && (
            <View style={[
              styles.answerChip,
              lastAnswer === 'YES' ? styles.answerYes : styles.answerNo,
            ]}>
              <Text style={styles.answerChipText}>{lastAnswer}</Text>
            </View>
          )}
        </View>
      )}

      {/* Board */}
      <ScrollView
        style={styles.boardScroll}
        contentContainerStyle={styles.boardContent}
        showsVerticalScrollIndicator={false}
      >
        <BoardGrid
          characters={board}
          boardSize={boardSize}
          testID="game-board-grid"
        />
      </ScrollView>

      {/* Bottom action area */}
      <View style={styles.actionArea}>
        {isMyTurn && turnPhase === 'idle' ? (
          <View style={styles.actions}>
            <View style={styles.actionBtn}>
              <Button
                label="Ask Question"
                variant="secondary"
                onPress={() => setQuestionModalVisible(true)}
                testID="ask-question-btn"
              />
            </View>
            <View style={styles.actionBtn}>
              <Button
                label="Make Guess"
                variant="primary"
                onPress={() => setGuessModalVisible(true)}
                testID="make-guess-btn"
              />
            </View>
          </View>
        ) : !isMyTurn && turnPhase === 'idle' ? (
          <View style={styles.waitingArea}>
            <Text style={styles.waitingText}>Waiting for {opponentName}...</Text>
          </View>
        ) : null}

        {myCharacter && (
          <View style={styles.myCharacterHint}>
            <Text style={styles.myCharacterLabel}>
              You are: {myCharacter.name}
            </Text>
          </View>
        )}
      </View>

      {/* Modals */}
      <QuestionModal
        visible={questionModalVisible}
        onAsk={handleAskQuestion}
        onClose={() => setQuestionModalVisible(false)}
        loading={askLoading}
      />

      <AnswerModal
        visible={isAnswering && !!lastQuestion && !lastAnswer}
        question={lastQuestion ?? ''}
        opponentName={opponentName}
        onAnswer={handleAnswer}
        loading={answerLoading}
      />

      <GuessModal
        visible={guessModalVisible}
        characters={board}
        eliminatedIds={eliminatedIds}
        onGuess={handleGuess}
        onClose={() => setGuessModalVisible(false)}
        loading={guessLoading}
      />

      {status === 'reconnecting' && <ReconnectingOverlay />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  opponentLabel: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  eliminatedCount: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  turnIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  turnDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textMuted,
  },
  turnDotActive: {
    backgroundColor: colors.accent,
  },
  turnText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  turnTextActive: {
    color: colors.accent,
    fontWeight: '600',
  },
  questionBanner: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    backgroundColor: colors.surfaceRaised,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  questionText: {
    ...typography.caption,
    color: colors.textSecondary,
    flex: 1,
    fontStyle: 'italic',
  },
  answerChip: {
    borderRadius: radius.sm,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
  },
  answerYes: {
    backgroundColor: colors.success + '33',
    borderWidth: 1,
    borderColor: colors.success,
  },
  answerNo: {
    backgroundColor: colors.danger + '33',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  answerChipText: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  boardScroll: {
    flex: 1,
  },
  boardContent: {
    paddingVertical: spacing.md,
  },
  actionArea: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionBtn: {
    flex: 1,
  },
  waitingArea: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  waitingText: {
    ...typography.body,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  myCharacterHint: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.sm,
    padding: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.accent + '44',
  },
  myCharacterLabel: {
    ...typography.caption,
    color: colors.accent,
    fontWeight: '600',
  },
});
