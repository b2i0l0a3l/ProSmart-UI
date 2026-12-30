import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { memo, ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import CustomInput from "../../components/customTextInput";
import EmailIcon from "../login/components/icon/emailIcon";
import useForgotPassword from "./hooks/useForgotPassword";

function ForgotPasswordScreen() {
  const {
    email,
    error,
    handleSendResetLink,
    sent,
    setEmail,
    setSent,
    setError,
    timer,
  } = useForgotPassword();
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-surface"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-5 pb-8 pt-4">
          <Pressable
            onPress={() => router.back()}
            hitSlop={8}
            className="h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white active:bg-slate-50"
          >
            <Ionicons name="arrow-back" size={20} color="#0f172a" />
          </Pressable>

          <View className="mt-7 gap-y-4">
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-secondaryContainer">
              <MaterialCommunityIcons
                name="lock-reset"
                size={28}
                color="#1F108E"
              />
            </View>

            <View className="gap-y-2">
              <Text className="text-3xl font-bold tracking-tight text-slate-900">
                Reset your password
              </Text>
              <Text className="text-base leading-relaxed text-slate-600">
                Enter the email linked to your ProMatcher account and we will
                send a secure reset link.
              </Text>
            </View>
          </View>

          <View className="mt-7 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200">
            <View className="gap-2">
              <Text className="text-sm font-semibold text-slate-900">
                Email address
              </Text>
              <CustomInput
                placeholder="alex.morgan@promatcher.com"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (error) setError("");
                  if (sent) setSent(false);
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="done"
                onSubmitEditing={handleSendResetLink}
                leftIcon={<EmailIcon width={20} height={20} color="#64748b" />}
              />
              {error ? (
                <Text className="text-xs font-medium text-error">{error}</Text>
              ) : (
                <Text className="text-xs text-slate-500">
                  The link expires in 30 minutes for security
                </Text>
              )}
            </View>

            {sent ? (
              <View className="flex-row items-center gap-2 rounded-xl bg-successContainer px-3.5 py-2.5">
                <Ionicons name="checkmark-circle" size={18} color="#006C4A" />
                <Text className="flex-1 text-xs font-medium text-success">
                  Reset link sent! Check your inbox.
                </Text>
              </View>
            ) : null}
            <SendResetLinkButton
              timer={timer}
              handleSendResetLink={handleSendResetLink}
            />
          </View>

          {/* Footer */}
          <View className="mt-auto items-center pt-10">
            <Pressable
              onPress={() => router.back()}
              hitSlop={8}
              className="active:opacity-70"
            >
              <Text className="text-sm font-bold text-primary">
                Return to sign in
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const SendResetLinkButton = memo(function SendResetLinkButton({
  handleSendResetLink,
  timer,
}: {
  handleSendResetLink: () => void;
  timer: number;
}): ReactNode {
  return (
    <Pressable
      disabled={timer > 0}
      onPress={handleSendResetLink}
      className="mt-1 rounded-xl bg-primary py-4 active:opacity-85 disabled:bg-primary/45"
    >
      <Text className="text-center text-base font-bold text-white">
        {timer > 0 ? `Send reset link after: ${timer}s` : "Send reset link"}
      </Text>
    </Pressable>
  );
});

export default memo(ForgotPasswordScreen);
