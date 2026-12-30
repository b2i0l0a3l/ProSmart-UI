import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import type { Info } from "../types/boardType";
import useOnboardingScreen from "./hooks/useOnboardingScreen";
import OnboardingFooter from "./OnboardingFooter";
import OnboardingHeader from "./OnboardingHeader";
import OnboardingPagination from "./OnboardingPagination";
import OnboardingSlide from "./OnboardingSlide";

const INFO: Info[] = [
  {
    id: 1,
    imageUrl: require("../../../assets/myImages/i5.png"),
    title: "Everything You Need, in One Place",
    description:
      "Discover trusted professionals for your needs. Find the right service quickly and effortlessly",
    pill: {
      color: "text-secondary",
      bgColor: "bg-secondaryContainer",
      icon: <Ionicons name="location-outline" size={20} color={"#712AE2"} />,
      title: "Local Discovery",
    },
  },
  {
    id: 2,
    imageUrl: require("../../../assets/myImages/i4.png"),
    title: "Compare Offers with Confidence",
    description:
      "Receive offers from different professionals. Compare prices, ratings, and details to make the best choice",
    pill: {
      color: "text-secondary",
      bgColor: "bg-secondaryContainer",
      icon: <Ionicons name="sparkles-outline" size={20} color={"#712AE2"} />,
      title: "Transparent Quotes",
    },
  },
  {
    id: 3,
    imageUrl: require("../../../assets/myImages/i6.png"),
    title: "Your Service, Your Choice",
    description:
      "Choose the professional that suits you, confirm your booking, and track your service every step of the way",
    pill: {
      color: "text-success",
      bgColor: "bg-successContainer",
      icon: <Ionicons name="shield-checkmark" size={20} color={"#006C4A"} />,
      title: "Protected Booking",
    },
  },
];

export default function OnboardingScreen() {
  const {
    currentIndex,
    setCurrentIndex,
    goToSlide,
    handleLastPage,
    flatListRef,
  } = useOnboardingScreen(INFO);

  const nextTitle =
    currentIndex < INFO.length - 1
      ? INFO[currentIndex].title
      : "Go To Sign Up!";
  return (
    <View className="flex-1 w-full bg-surface">
      <OnboardingHeader
        currentIndex={currentIndex}
        handleLastPage={handleLastPage}
        goToSlide={goToSlide}
      />

      <View className="flex-1">
        <OnboardingSlide
          INFO={INFO}
          setCurrentIndex={setCurrentIndex}
          ref={flatListRef}
        />
      </View>
      <OnboardingPagination currentPage={currentIndex} goToSlide={goToSlide} />
      <OnboardingFooter
        goToSlide={goToSlide}
        currentIndex={currentIndex}
        nextTitle={nextTitle}
      />
    </View>
  );
}
