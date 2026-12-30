import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormData } from "../validator/loginSchema";

export default function useLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const handleSingIn = useCallback((form: LoginFormData) => {
    setIsLoading(true);
    if (!form) return;
    console.log("hhhhh");
    if (form.email === "b@gmail.com" && form.password === "Bilal123!")
      router.push("/accountSetup");
    setIsLoading(false);
  }, []);

  return {
    showPassword,
    isLoading,
    handleSingIn,
    handleSubmit,
    control,
    errors,
    setShowPassword,
    reset,
  };
}
