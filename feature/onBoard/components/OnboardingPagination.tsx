import { memo } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import type { OnboardingPagination as OnboardingPaginationProps } from "../types/boardType";

function OnboardingPagination({
  currentPage,
  goToSlide,
}: OnboardingPaginationProps) {
  return (
    <View className="items-center">
      <View className="flex-row items-center justify-center gap-x-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Pressable key={i} onPress={() => goToSlide(i)}>
            <PaginationDot active={currentPage === i} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const PaginationDot = memo(function PaginationDot({
  active,
}: {
  active: boolean;
}) {
  const animatedStyle = useAnimatedStyle(() => ({
    width: withTiming(active ? 32 : 12, { duration: 300 }),
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className={`h-3 rounded-full ${active ? "bg-primary" : "bg-slate-300"}`}
    />
  );
});

export default memo(OnboardingPagination);
