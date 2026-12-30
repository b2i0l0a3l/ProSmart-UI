import { memo } from "react";
import { Pressable, Text, View } from "react-native";
import { OnboardingHeaderProps } from "../types/boardType";
import ArrowLeftIcon from "./Icon/ArrowLeftIcon";

function OnboardingHeader({
  handleLastPage,
  currentIndex,
  goToSlide,
}: OnboardingHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-6 py-3">
      <View className="w-12">
        {currentIndex > 0 && (
          <Pressable
            onPress={() => goToSlide(currentIndex - 1)}
            className="rounded-full border border-slate-200 bg-white p-3"
          >
            <ArrowLeftIcon />
          </Pressable>
        )}
      </View>

      <Pressable onPress={handleLastPage} hitSlop={10}>
        <Text
          className={`text-base font-semibold text-indigo-500 ${
            currentIndex === 0 ? "translate-y-3.5" : ""
          }`}
        >
          Skip
        </Text>
      </Pressable>
    </View>
  );
}

export default memo(OnboardingHeader);
