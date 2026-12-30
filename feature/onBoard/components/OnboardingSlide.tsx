import { Image, type ImageProps } from "expo-image";
import { memo, useCallback } from "react";
import {
  FlatList,
  ListRenderItem,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import type { Info, OnboardingSlideProps } from "../types/boardType";

function OnboardingSlide({ INFO, setCurrentIndex, ref }: OnboardingSlideProps) {
  const { width } = useWindowDimensions();

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / width);
      setCurrentIndex(index);
    },
    [width, setCurrentIndex]
  );

  const renderItem: ListRenderItem<Info> = useCallback(
    ({ item }) => <SlideCard item={item} width={width} />,
    [width]
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<Info> | null | undefined, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width]
  );

  return (
    <FlatList
      ref={ref}
      data={INFO}
      horizontal
      pagingEnabled
      initialNumToRender={3}
      maxToRenderPerBatch={3}
      windowSize={3}
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id.toString()}
      getItemLayout={getItemLayout}
      onMomentumScrollEnd={handleMomentumScrollEnd}
      renderItem={renderItem}
    />
  );
}

const SlideCard = memo(function SlideCard({
  item,
  width,
}: {
  item: Info;
  width: number;
}) {
  return (
    <View style={{ width }} className="justify-center gap-4 px-6">
      <View className="h-[300px] items-center justify-center rounded-xl bg-white">
        <Image
          source={item.imageUrl as ImageProps["source"]}
          contentFit="contain"
          priority="high"
          cachePolicy="memory-disk"
          transition={0}
          style={{ width: "100%", height: "100%", borderRadius: 12 }}
        />
      </View>

      <View className="gap-3">
        <View className="flex-row">
          <View
            className={`flex-row items-center gap-x-2 ${item.pill.bgColor} rounded-3xl px-3 py-1`}
          >
            {item.pill.icon}
            <Text className={`font-medium tracking-wide ${item.pill.color}`}>
              {item.pill.title}
            </Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="text-2xl font-semibold leading-tight tracking-wide text-black">
            {item.title}
          </Text>

          <Text className="text-xl leading-relaxed tracking-wide text-slate-500">
            {item.description}
          </Text>
        </View>
      </View>
    </View>
  );
});

export default memo(OnboardingSlide);
