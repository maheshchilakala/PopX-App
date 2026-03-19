import { useState } from 'react';
import './styles.css';
import Welcome from './pages/Welcome';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import Account from './pages/Account';
import StepNavigation from './components/StepNavigation';

const SCREENS = {
  1: 'Welcome',
  2: 'Signin',
  3: 'Signup',
  4: 'Account',
};

export default function App() {
  const [step, setStep] = useState(1);

  const renderScreen = () => {
    switch (step) {
      case 1:
        return (
          <Welcome
            onCreateAccount={() => setStep(3)}
            onLogin={() => setStep(2)}
          />
        );
      case 2:
        return <Signin onLogin={() => setStep(4)} />;
      case 3:
        return <Signup onSubmit={() => setStep(4)} />;
      case 4:
        return <Account />;
      default:
        return null;
    }
  };

  return (
    <div className="app-wrapper">
      <div className="card">
        {renderScreen()}
        <StepNavigation step={step} setStep={setStep} total={4} />
      </div>
    </div>
  );
}
