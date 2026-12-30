import CyberpunkBackground from './components/Background/CyberpunkBackground';
import NetworkGraph from './components/NetworkGraph';
import Tooltip from './components/UI/Tooltip';
import LoadingScreen from './components/UI/LoadingScreen';

export default function App() {
  return (
    <div className="fixed inset-0">
      <CyberpunkBackground />
      <NetworkGraph />
      <Tooltip />
      <LoadingScreen />
    </div>
  );
}
