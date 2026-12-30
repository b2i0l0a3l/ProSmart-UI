import { memo, ReactNode, useState } from "react";
import { TextInput, TextInputProps, View } from "react-native";

interface FormInputProps extends TextInputProps {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

function CustomInput({
  leftIcon,
  rightIcon,
  onFocus,
  onBlur,
  ...props
}: FormInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      className={`flex-row items-center rounded-xl border bg-slate-50 px-4 ${
        isFocused ? "border-[#1F108E] bg-white" : "border-slate-200"
      }`}
    >
      {leftIcon ? <View>{leftIcon}</View> : null}
      <TextInput
        selectionColor="#1F108E"
        cursorColor="#1F108E"
        {...props}
        placeholderTextColor="#94a3b8"
        onFocus={(e) => {
          setIsFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        className="flex-1 px-3 py-3.5 text-base  text-slate-900"
      />
      {rightIcon ? <View>{rightIcon}</View> : null}
    </View>
  );
}
export default memo(CustomInput);
