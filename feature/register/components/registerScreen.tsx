import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import RegisterForm from "./registerForm";

export default function RegisterScreen() {

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#F8F9FF]"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 items-center gap-y-7 px-5 pb-8 pt-10">
          {/* Header */}
          <View className="w-full gap-y-1.5">
            <Text className="text-3xl font-semibold leading-snug tracking-wide text-slate-900">
              Create account
            </Text>
            <Text className="text-base leading-relaxed tracking-wide text-slate-600">
              Join ProMatcher to book services, manage offers, and chat with
              pros.
            </Text>
          </View>

          {/* Form */}
            <RegisterForm/>
          {/* Footer */}
          <View className="flex-1 justify-end">
            <View className="flex-row items-center">
              <Text className="text-sm text-slate-500">
                Already have an account?{" "}
              </Text>
              <Pressable
                onPress={() => router.back()}
                className="active:opacity-70"
              >
                <Text className="text-sm font-semibold text-[#1F108E]">
                  Sign in
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
