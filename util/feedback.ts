import { Platform, ToastAndroid, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';

export function toast(msg: string) {
  if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.SHORT);
  else Alert.alert(msg);
}
export async function copyText(text: string) {
  await Clipboard.setStringAsync(text);
  toast('కాపీ చేయబడింది · Copied');
}
