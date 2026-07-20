import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const NAME_KEY = '@diartok/display_name';

export function useCurrentUser() {
  const [displayName, setDisplayName] = useState('مستخدم ديار توك');

  useEffect(() => {
    AsyncStorage.getItem(NAME_KEY).then((n) => {
      if (n) setDisplayName(n);
    });
  }, []);

  function saveName(name: string) {
    setDisplayName(name);
    AsyncStorage.setItem(NAME_KEY, name);
  }

  return { displayName, saveName };
}
