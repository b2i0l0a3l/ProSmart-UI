import { SafeAreaView } from "react-native-safe-area-context";
import RegisterScreen from "../../feature/register/components/registerScreen";

export default function RegisterPage() {
  return (
    <SafeAreaView className="flex-1">
      <RegisterScreen />
    </SafeAreaView>
  );
}
