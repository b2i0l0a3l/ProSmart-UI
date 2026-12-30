import { Ionicons } from "@expo/vector-icons";
import { memo } from "react";
import { Controller } from "react-hook-form";
import { Pressable, Text, View } from "react-native";
import FormInput from "../../../components/customTextInput";
import EmailIcon from "../../login/components/icon/emailIcon";
import useRegisterForm from "../hooks/useRegisterForm";

function RegisterFrom() {
  const {
    control,
    errors,
    handleSubmit,
    agreeToTerms,
    setAgreeToTerms,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    handleRegister,
  } = useRegisterForm();

  return (
    <View className="w-full gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm shadow-slate-200">
      <View className="gap-2">
        <Text className="text-sm font-medium text-slate-800">Full Name</Text>
        <Controller
          control={control}
          name="fullName"

          render={({ field: { value, onChange, onBlur } }) => (
            <FormInput
              placeholder="John Doe"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              leftIcon={
                <Ionicons name="person-outline" size={20} color="#64748b" />
              }
            />
          )}
        />
        {errors.fullName && (
          <View>
            <Text className="text-red-500 text-sm">
              {errors.fullName.message}
            </Text>
          </View>
        )}
      </View>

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
          <View>
            <Text className="text-red-500 text-sm">{errors.email.message}</Text>
          </View>
        )}
      </View>

      <View className="gap-2">
        <Text className="text-sm font-medium text-slate-800">Password</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormInput
              placeholder="Create a password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="next"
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
          <View>
            <Text className="text-red-500 text-sm">
              {errors.password.message}
            </Text>
          </View>
        )}
      </View>

      <View className="gap-2">
        <Text className="text-sm font-medium text-slate-800">
          Confirm Password
        </Text>
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { value, onChange, onBlur } }) => (
            <FormInput
              placeholder="Re-enter your password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="new-password"
              textContentType="newPassword"
              returnKeyType="done"
              leftIcon={
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#64748b"
                />
              }
              rightIcon={
                <Pressable
                  onPress={() => setShowConfirmPassword((prev) => !prev)}
                  hitSlop={8}
                  className="active:opacity-60"
                >
                  <Ionicons
                    name={
                      showConfirmPassword ? "eye-off-outline" : "eye-outline"
                    }
                    size={20}
                    color="#64748b"
                  />
                </Pressable>
              }
            />
          )}
        />
        {errors.confirmPassword && (
          <View>
            <Text className="text-red-500 text-sm">
              {errors.confirmPassword.message}
            </Text>
          </View>
        )}
      </View>

      {/* Terms checkbox */}
      <Pressable
        onPress={() => setAgreeToTerms((prev) => !prev)}
        className="mt-1 flex-row items-center gap-x-2.5 active:opacity-80"
      >
        <View
          className={`h-5 w-5 items-center justify-center rounded-md border ${
            agreeToTerms
              ? "border-[#1F108E] bg-[#1F108E]"
              : "border-slate-300 bg-white"
          }`}
        >
          {agreeToTerms ? (
            <Ionicons name="checkmark" size={14} color="#ffffff" />
          ) : null}
        </View>
        <Text className="flex-1 text-xs leading-relaxed text-slate-600">
          I agree to the{" "}
          <Text className="font-medium text-[#712AE2]">Terms of Service</Text>{" "}
          and <Text className="font-medium text-[#712AE2]">Privacy Policy</Text>
        </Text>
      </Pressable>

      <Pressable
        onPress={() => handleSubmit(handleRegister)()}
        className="mt-1 rounded-xl bg-[#1F108E] py-4 active:opacity-85"
      >
        <Text className="text-center text-base font-bold text-white">
          Create account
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

export default memo(RegisterFrom);
