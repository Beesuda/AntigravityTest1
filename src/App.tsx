
import { Layout } from './components/layout/Layout';
import { DesignCanvas } from './components/canvas/DesignCanvas';
import { CanvasProvider } from './context/CanvasContext';

function App() {
  return (
    <CanvasProvider>
      <Layout>
        <DesignCanvas />
      </Layout>
    </CanvasProvider>
  );
}

export default App;
