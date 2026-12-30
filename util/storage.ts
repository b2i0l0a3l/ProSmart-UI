
import AsyncStorage from "@react-native-async-storage/async-storage";

class Storage<T>{
    static async storeObject<T>(key: string, value: T): Promise<void> {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(key, jsonValue);
    }

    static async getObject<T>(key: string): Promise<T | null> {
        const jsonValue = await AsyncStorage.getItem(key);

        if (jsonValue === null) return null;

        return JSON.parse(jsonValue);
    }

  static async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  }
}

export default Storage;
