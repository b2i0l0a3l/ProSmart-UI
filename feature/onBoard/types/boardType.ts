import { ReactNode, RefObject } from "react";
import { FlatList, ImageSourcePropType } from "react-native";

type Pill = {
  title: string;
  icon: ReactNode;
  bgColor : string;
  color : string;
};
export type Info = {
  id: number;
  imageUrl: ImageSourcePropType;
  title: string;
  description: string;
  pill: Pill;
};

export interface OnboardingSlideProps {
  INFO: Info[];
  setCurrentIndex: (index: number) => void;
  ref: RefObject<FlatList<Info> | null>;
}
export interface OnboardingFooterProps {
  nextTitle: string;
  currentIndex: number;
  goToSlide: (index: number) => void;
}
interface GoToSlide {
  goToSlide: (index: number) => void;

}
export interface OnboardingHeaderProps extends GoToSlide{
  currentIndex: number;
  handleLastPage: () => void;
}
export interface OnboardingHeaderProps extends GoToSlide{
  currentIndex: number;
  goToSlide: (index: number) => void;
  handleLastPage: () => void;
}
export interface OnboardingPagination extends GoToSlide {
  currentPage : number;
}