import { router } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import LoginFrom from "./loginFrom";

export default function LoginScreen() {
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
        <View className="flex-1 items-center gap-y-8 px-5 pb-8 pt-12">
          {/* Header */}
          <View className="w-full gap-y-1.5">
            <Text className="text-3xl font-semibold leading-snug tracking-wide text-slate-900">
              Welcome back
            </Text>
            <Text className="text-base leading-relaxed tracking-wide text-slate-600">
              Sign in to manage your bookings, offers, and messages.
            </Text>
          </View>

          {/* Form */}
          <LoginFrom/>
          {/* Footer */}
          <View className="flex-1 justify-end">
            <View className="flex-row items-center">
              <Text className="text-sm text-slate-500">
                New To ProMatcher?{" "}
              </Text>
              <Pressable
                onPress={() => router.push("/register")}
                className="active:opacity-70"
              >
                <Text className="text-sm font-semibold text-[#1F108E]">
                  Create an account
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

