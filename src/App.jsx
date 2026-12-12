import { ToastProvider } from './lib.jsx';
import Mia from './mia/Mia.jsx';
import Rafa from './rafa/Rafa.jsx';
import Switcher from './components/Switcher.jsx';

export default function App({ page }) {
  return (
    <ToastProvider>
      <main>{page === 'rafa' ? <Rafa /> : <Mia />}</main>
      <Switcher page={page} />
    </ToastProvider>
  );
}
