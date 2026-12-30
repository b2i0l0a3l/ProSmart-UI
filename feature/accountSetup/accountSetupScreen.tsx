import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ComponentProps, memo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

type RoleId = "customer" | "provider";

interface RoleOption {
  id: RoleId;
  title: string;
  subtitle: string;
  description: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  ctaLabel: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    id: "customer",
    title: "Customer",
    subtitle: "Hire local experts",
    description:
      "Post requests, compare itemized offers, and book vetted service providers near you.",
    icon: "account-search-outline",
    ctaLabel: "Continue as Customer",
  },
  {
    id: "provider",
    title: "Service Provider",
    subtitle: "Offer your services",
    description:
      "Build your verified profile, respond to local leads, and manage client bookings.",
    icon: "hammer-wrench",
    ctaLabel: "Continue as Service Provider",
  },
];

function AccountSetupScreen() {
  const [selectedRole, setSelectedRole] = useState<RoleId>("customer");

  const activeOption =
    ROLE_OPTIONS.find((role) => role.id === selectedRole) ?? ROLE_OPTIONS[0];

  const handleContinue = () => {
    console.log("Selected role:", selectedRole);
  };

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 px-5 pb-8 pt-4">
          {/* Top Bar */}
          <View className="flex-row items-center justify-between">
            <Pressable
              onPress={() => router.back()}
              hitSlop={8}
              className="h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white active:bg-slate-50"
            >
              <Ionicons name="arrow-back" size={20} color="#0f172a" />
            </Pressable>
            <Text className="text-sm font-semibold text-slate-800">
              Account Setup
            </Text>
          </View>

          {/* Heading */}
          <View className="mt-7 gap-y-2.5">
            <Text className="text-3xl font-bold leading-tight tracking-tight text-slate-900">
              How will you{"\n"}use ProMatcher?
            </Text>
            <Text className="text-base leading-relaxed text-slate-600">
              Select your primary role so we can tailor your onboarding
              experience.
            </Text>
          </View>

          {/* Role Cards */}
          <View className="mt-7 gap-4">
            {ROLE_OPTIONS.map((role) => {
              const isSelected = role.id === selectedRole;

              return (
                <Pressable
                  key={role.id}
                  onPress={() => setSelectedRole(role.id)}
                  className={`rounded-2xl bg-white p-5 shadow-sm shadow-slate-200 active:opacity-95 ${
                    isSelected
                      ? "border-2 border-primary"
                      : "border border-slate-200"
                  }`}
                >
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1 flex-row items-center gap-3.5">
                      <View
                        className={`h-12 w-12 items-center justify-center rounded-xl ${
                          isSelected
                            ? "bg-secondaryContainer"
                            : "bg-surfaceContainerLow"
                        }`}
                      >
                        <MaterialCommunityIcons
                          name={role.icon}
                          size={24}
                          color="#1F108E"
                        />
                      </View>
                      <View className="flex-1 gap-0.5">
                        <Text
                          className={`text-lg font-bold ${
                            isSelected ? "text-primary" : "text-slate-900"
                          }`}
                        >
                          {role.title}
                        </Text>
                        <Text className="text-xs font-medium text-slate-500">
                          {role.subtitle}
                        </Text>
                      </View>
                    </View>

                    {/* Radio Indicator */}
                    <View
                      className={`mt-1 h-6 w-6 items-center justify-center rounded-full ${
                        isSelected
                          ? "bg-secondary"
                          : "border-2 border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected ? (
                        <Ionicons name="checkmark" size={14} color="#ffffff" />
                      ) : null}
                    </View>
                  </View>

                  <Text className="mt-4 text-sm leading-relaxed text-slate-600">
                    {role.description}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Footer CTA */}
          <View className="mt-auto gap-3 pt-10">
            <Pressable
              onPress={handleContinue}
              className="flex-row items-center justify-center gap-2 rounded-xl bg-primary py-4 active:opacity-85"
            >
              <Text className="text-base font-bold text-white">
                {activeOption.ctaLabel}
              </Text>
              <Ionicons name="arrow-forward" size={18} color="#ffffff" />
            </Pressable>

            <Text className="text-center text-xs text-slate-500">
              You can switch or add roles anytime in account settings.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

export default memo(AccountSetupScreen);
