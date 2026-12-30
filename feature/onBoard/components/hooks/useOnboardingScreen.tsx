import { router } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { FlatList } from "react-native";
import Storage from "../../../../util/storage";
import { Info } from "../../types/boardType";

export default function useOnboardingScreen(INFO: Info[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList<Info>>(null);

  const handleLastPage = useCallback(async () => {
    await Storage.storeObject<boolean>("onboardingCompleted", true);
    router.replace("/login");
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= INFO.length) return;
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
      });
      setCurrentIndex(index);
    },
    [INFO.length]
  );

  return {
    currentIndex,
    setCurrentIndex,
    flatListRef,
    goToSlide,
    handleLastPage,
  };
}
