import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LoginScreen from "../../feature/login/components/loginScreen";
import OnboardingScreen from "../../feature/onBoard/components/onboardingScreen";
import Storage from "../../util/storage";

export default function Index() {
  const [isSeen, setIsSeen] = useState<null | boolean>(null);
  useEffect(() => {
    const fn = async () => {
      const res = await Storage.getObject<boolean>("onboardingCompleted");
      if (res === null) {
        setIsSeen(false);
        return;
      }
      setIsSeen(res);
    };
    fn();
  }, []);
  if (isSeen === null) return null;

  if (!isSeen)
    return (
      <SafeAreaView className="flex-1">
        <OnboardingScreen />
      </SafeAreaView>
    );

  return (
    <SafeAreaView className="flex-1">
      <LoginScreen />
    </SafeAreaView>
  );
}
