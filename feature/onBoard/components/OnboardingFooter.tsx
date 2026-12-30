import { router } from "expo-router";
import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import Storage from "../../../util/storage";
import type { OnboardingFooterProps } from "../types/boardType";
import ArrowIcon from "./Icon/ArrowIcon";

function OnboardingFooter({
  currentIndex,
  nextTitle,
  goToSlide,
}: OnboardingFooterProps) {
  const handlePress = async () => {
    if (currentIndex === 2) {
      await Storage.storeObject<boolean>("onboardingCompleted", true);
      router.replace("/login");
      return;
    }
    goToSlide(currentIndex + 1);
  };

  return (
    <View className="px-4 py-3">
      <Pressable
        onPress={handlePress}
        className="flex-row items-center justify-center gap-x-3 rounded-lg bg-blue-800 px-2 py-3 active:bg-blue-900"
      >
        <Text className="text-center font-semibold leading-relaxed tracking-wide text-white">
          Next: {nextTitle}
        </Text>
        <ArrowIcon />
      </Pressable>
    </View>
  );
}

export default memo(OnboardingFooter);
