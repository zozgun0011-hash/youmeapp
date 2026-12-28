import React, { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { AppScreen } from "../../components/AppScreen";
import { EmptyState } from "../../components/EmptyState";
import { FeedbackBanner } from "../../components/FeedbackBanner";
import { ScreenHeader } from "../../components/ScreenHeader";
import { useAppState } from "../../state/AppStateProvider";
import { useAppTheme } from "../../theme/ThemeProvider";

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useAppTheme();
  const { conversations, sendMessage, openConversation } = useAppState();
  const [draft, setDraft] = useState("");
  const [errorText, setErrorText] = useState<string | null>(null);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const conversationId = Array.isArray(id) ? id[0] : id;
  const conversation = conversations.find((c) => c.id === conversationId);

  useEffect(() => {
    if (conversationId) {
      openConversation(conversationId);
    }
  }, [conversationId]);

  const handleSend = () => {
    if (!conversation) return;
    if (!draft.trim()) {
      setErrorText("Göndermek için bir mesaj yaz.");
      return;
    }
    const ok = sendMessage(conversation.id, draft);
    if (ok) {
      setDraft("");
      setErrorText(null);
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 60);
    }
  };

  if (!conversation) {
    return (
      <AppScreen
        edges={["top", "bottom", "left", "right"]}
        header={<ScreenHeader title="Sohbet" fallbackHref="/" />}
      >
        <EmptyState
          icon="chatbubble-outline"
          title="Sohbet bulunamadı"
          description="Seçilen konuşma listede bulunamadı. Sohbetler ekranına dönerek yeniden seçebilirsin."
          actionLabel="Sohbetlere dön"
          onAction={() => router.replace("/")}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen
      scroll={false}
      keyboardAware
      edges={["top", "bottom", "left", "right"]}
      header={
        <ScreenHeader
          title={conversation.name}
          subtitle={
            conversation.isAnonymous
              ? "Anonim demo sohbeti"
              : `${conversation.handle} · Yerel demo`
          }
          fallbackHref="/"
          rightAction={
            <View
              style={[
                styles.headerAvatar,
                { backgroundColor: conversation.color },
              ]}
            >
              <Text style={styles.headerAvatarText}>
                {conversation.initials}
              </Text>
            </View>
          }
        />
      }
      footer={
        <View style={styles.footerContainer}>
          {errorText ? (
            <Text style={[styles.errorText, { color: colors.danger }]}>
              {errorText}
            </Text>
          ) : null}
          <View style={styles.composerRow}>
            <View
              style={[
                styles.inputBox,
                { backgroundColor: colors.input, borderColor: colors.border },
              ]}
            >
              <TextInput
                value={draft}
                onChangeText={(value) => {
                  setDraft(value);
                  if (errorText) setErrorText(null);
                }}
                placeholder="Mesaj yaz..."
                placeholderTextColor={colors.muted}
                accessibilityLabel="Mesaj yaz"
                returnKeyType="send"
                onSubmitEditing={handleSend}
                style={[styles.input, { color: colors.text }]}
              />
            </View>
            <Pressable
              onPress={handleSend}
              accessibilityRole="button"
              accessibilityLabel="Mesajı gönder"
              style={({ pressed }) => [
                styles.sendButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}
            >
              <Ionicons name="send" size={18} color={colors.onPrimary} />
            </Pressable>
          </View>
        </View>
      }
    >
      <FeedbackBanner
        tone="info"
        message="Demo modu: Gönderilen mesajlar gerçek bir sunucuya iletilmez, yalnızca bu oturumda yerel olarak görüntülenir."
      />

      <ScrollView
        ref={scrollRef}
        style={styles.messagesScroll}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {conversation.messages.map((msg) => {
          if (msg.sender === "system") {
            return (
              <View
                key={msg.id}
                style={[
                  styles.systemBubble,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color={colors.primary}
                />
                <Text style={[styles.systemText, { color: colors.muted }]}>
                  {msg.text}
                </Text>
              </View>
            );
          }

          const isMe = msg.sender === "me";
          return (
            <View
              key={msg.id}
              style={[
                styles.bubbleWrap,
                isMe ? styles.bubbleRight : styles.bubbleLeft,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  isMe
                    ? {
                        backgroundColor: colors.primary,
                        borderBottomRightRadius: 6,
                      }
                    : {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                        borderWidth: 1,
                        borderBottomLeftRadius: 6,
                      },
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    { color: isMe ? colors.onPrimary : colors.text },
                  ]}
                >
                  {msg.text}
                </Text>
                <Text
                  style={[
                    styles.bubbleTime,
                    {
                      color: isMe ? colors.onPrimary : colors.muted,
                      opacity: isMe ? 0.8 : 1,
                    },
                  ]}
                >
                  {msg.time}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  headerAvatarText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    gap: 10,
    paddingVertical: 6,
  },
  systemBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    maxWidth: "92%",
  },
  systemText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },
  bubbleWrap: {
    flexDirection: "row",
  },
  bubbleLeft: {
    justifyContent: "flex-start",
  },
  bubbleRight: {
    justifyContent: "flex-end",
  },
  bubble: {
    maxWidth: "82%",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 4,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bubbleTime: {
    fontSize: 11,
    alignSelf: "flex-end",
  },
  footerContainer: {
    gap: 6,
  },
  errorText: {
    fontSize: 12,
    fontWeight: "600",
  },
  composerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  inputBox: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  input: {
    fontSize: 14,
    paddingVertical: 8,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});
