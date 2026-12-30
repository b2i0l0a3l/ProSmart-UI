import { SafeAreaView } from "react-native-safe-area-context";
import ForgotPasswordScreen from "../../feature/forgotPassword/forgotPasswordScreen";

export default function ForgotPassword() {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <ForgotPasswordScreen />
    </SafeAreaView>
  );
}
