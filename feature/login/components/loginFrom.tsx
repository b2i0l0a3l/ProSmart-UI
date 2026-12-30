import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { memo, useCallback } from "react";
import { Controller } from "react-hook-form";
import { Pressable, Text, View } from "react-native";
import FormInput from "../../../components/customTextInput";
import useLoginForm from "../hooks/useLoginForm";
import EmailIcon from "./icon/emailIcon";

function LoginFrom() {
  const {
    control,
    errors,
    showPassword,
    setShowPassword,
    handleSingIn,
    isLoading,
    handleSubmit,
    reset,
  } = useLoginForm();
  useFocusEffect(
    useCallback(() => {
      return () => {
        reset();
      };
    }, [reset]),
  );
  return (
    <View className="w-full gap-5 rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm shadow-slate-200">
      <View className="gap-2">
        <Text className="text-sm font-medium text-slate-800">
          Email Address
        </Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormInput
              placeholder="name@example.com"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
              leftIcon={<EmailIcon width={20} height={20} color="#64748b" />}
            />
          )}
        />
        {errors.email && (
          <Text className="text-red-500 text-sm">{errors.email.message}</Text>
        )}
      </View>

      <View className="gap-2">
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-medium text-slate-800">Password</Text>
          <Pressable
            className="active:opacity-70"
            onPress={() => router.push("/forgotpassword")}
          >
            <Text className="text-sm font-medium text-[#712AE2]">
              Forgot Password?
            </Text>
          </Pressable>
        </View>
        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormInput
              placeholder="Enter your password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password"
              textContentType="password"
              leftIcon={
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#64748b"
                />
              }
              rightIcon={
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={8}
                  className="active:opacity-60"
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#64748b"
                  />
                </Pressable>
              }
            />
          )}
        />
        {errors.password && (
          <Text className="text-sm text-red-500">
            {errors.password.message}
          </Text>
        )}
      </View>

      <Pressable
        onPress={() => handleSubmit(handleSingIn)()}
        className="mt-1 rounded-xl bg-[#1F108E] py-4 active:opacity-85"
      >
        <Text className="text-center text-base font-bold text-white">
          {isLoading ? "Sign in ..." : "Sign in"}
        </Text>
      </Pressable>

      <View className="flex-row items-center gap-x-3">
        <View className="h-[1px] flex-1 bg-slate-200" />
        <Text className="text-sm text-slate-500">or continue with</Text>
        <View className="h-[1px] flex-1 bg-slate-200" />
      </View>

      <View className="flex-row gap-3">
        <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 active:bg-slate-50">
          <Ionicons name="logo-google" size={18} color="#0f172a" />
          <Text className="text-sm font-semibold text-slate-800">Google</Text>
        </Pressable>
        <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 active:bg-slate-50">
          <Ionicons name="logo-apple" size={18} color="#0f172a" />
          <Text className="text-sm font-semibold text-slate-800">Apple</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default memo(LoginFrom);
