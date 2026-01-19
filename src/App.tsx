import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout';
import {
  Dashboard,
  Blueprints,
  BlueprintBuilder,
  Contracts,
  NewContract,
  ContractDetail,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/blueprints" element={<Blueprints />} />
          <Route path="/blueprints/new" element={<BlueprintBuilder />} />
          <Route path="/blueprints/:id" element={<BlueprintBuilder />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/contracts/new" element={<NewContract />} />
          <Route path="/contracts/:id" element={<ContractDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
