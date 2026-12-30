import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { RegisterFromData, RegisterSchema } from "../validator/registerSchema";

export default function useRegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFromData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      confirmPassword: "",
      fullName: "",
      password: "",
    },
  });
  const handleRegister = (data: RegisterFromData) => {
    if (!agreeToTerms) return;
    console.log(data);
  };
  return {
    agreeToTerms,
    setAgreeToTerms,
    showPassword,
    showConfirmPassword,
    handleRegister,
    setShowPassword,
    setShowConfirmPassword,
    handleSubmit,
    control,
    errors,
  };
}
