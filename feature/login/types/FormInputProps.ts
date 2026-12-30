import { ReactNode } from "react";
import { TextInputProps } from "react-native";

export interface FormInputProps extends TextInputProps {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}
