import FluentPortfolio from './components/FluentPortfolio';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      <FluentPortfolio />
      <Analytics />
    </>
  );
}
