import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { CurrentScreen } from './screens/CurrentScreen';

export type AppPage = 'colors' | 'components' | 'icons' | 'illustrations' | 'screens' | 'typography';

export const App: React.FC = () => {
  const [page, setPage] = useState<AppPage>(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    if (hash === '#colors') return 'colors';
    if (hash === '#icons') return 'icons';
    if (hash === '#illustrations') return 'illustrations';
    if (hash === '#screens') return 'screens';
    if (hash === '#typography') return 'typography';
    return 'components';
  });

  const navigate = (p: AppPage) => {
    setPage(p);
    if (typeof window !== 'undefined') window.location.hash = p === 'components' ? '' : p;
  };

  return (
    <View style={styles.root}>
      <CurrentScreen activePage={page} onNavigate={navigate} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#ffffff' },
});
