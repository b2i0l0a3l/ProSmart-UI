import { SafeAreaView } from "react-native-safe-area-context";
import AccountSetupScreen from "../../feature/accountSetup/accountSetupScreen";

export default function AccountSetup() {
  return (
    <SafeAreaView className="flex-1 bg-surface">
      <AccountSetupScreen />
    </SafeAreaView>
  );
}
