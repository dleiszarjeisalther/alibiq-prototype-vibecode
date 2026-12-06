import { useApp } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { AppProvider } from './context/AppContext';
import { SeoHead } from './seo/SeoHead';
import type { ScreenId } from './types/alabiq';

function RoutedApp() {
  const { activeScreen } = useApp();

  return (
    <>
      <SeoHead screen={activeScreen} />
      <AppShell />
    </>
  );
}

export default function App({ initialScreen }: { initialScreen?: ScreenId } = {}) {
  return (
    <AppProvider initialScreen={initialScreen}>
      <RoutedApp />
    </AppProvider>
  );
}
