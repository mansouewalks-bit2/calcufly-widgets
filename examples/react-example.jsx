import React, { useEffect, useRef } from 'react';

/**
 * CalcuFly Widget Component for React
 *
 * Visit https://calcufly.com for more calculators
 */

const CalcuFlyWidget = ({ calculator, options = {} }) => {
  const containerRef = useRef(null);
  const widgetId = useRef(`calcufly-${calculator}-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    // Load CalcuFly embed script
    const script = document.createElement('script');
    script.src = 'https://calcufly.com/widgets/embed.js';
    script.async = true;

    script.onload = () => {
      if (window.CalcuFly) {
        window.CalcuFly.embed(calculator, widgetId.current, options);
      }
    };

    document.body.appendChild(script);

    return () => {
      // Cleanup
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [calculator, options]);

  return <div ref={containerRef} id={widgetId.current}></div>;
};

// Example usage components

export const MortgageCalculatorWidget = () => {
  return (
    <div>
      <h2>Mortgage Calculator</h2>
      <p>
        Calculate your monthly mortgage payment.
        Visit <a href="https://calcufly.com/mortgage-calculator" target="_blank" rel="noopener noreferrer">
          CalcuFly Mortgage Calculator
        </a> for more features.
      </p>
      <CalcuFlyWidget calculator="mortgage-calculator" />
    </div>
  );
};

export const BMICalculatorWidget = () => {
  return (
    <div>
      <h2>BMI Calculator</h2>
      <p>
        Calculate your Body Mass Index.
        More health tools at <a href="https://calcufly.com/bmi-calculator" target="_blank" rel="noopener noreferrer">
          CalcuFly BMI Calculator
        </a>.
      </p>
      <CalcuFlyWidget calculator="bmi-calculator" />
    </div>
  );
};

export const InvestmentCalculatorWidget = () => {
  return (
    <div>
      <h2>Investment Calculator</h2>
      <p>
        Calculate your investment returns.
        Try <a href="https://calcufly.com/investment-calculator" target="_blank" rel="noopener noreferrer">
          CalcuFly Investment Calculator
        </a>.
      </p>
      <CalcuFlyWidget calculator="investment-calculator" />
    </div>
  );
};

export const PercentageCalculatorWidget = () => {
  return (
    <div>
      <h2>Percentage Calculator</h2>
      <p>
        All percentage calculations.
        Visit <a href="https://calcufly.com/percentage-calculator" target="_blank" rel="noopener noreferrer">
          CalcuFly Percentage Calculator
        </a>.
      </p>
      <CalcuFlyWidget calculator="percentage-calculator" />
    </div>
  );
};

// Main demo app
const App = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>CalcuFly React Widgets</h1>

      <div style={{ textAlign: 'center', margin: '30px 0' }}>
        <a href="https://calcufly.com" target="_blank" rel="noopener noreferrer"
           style={{ margin: '0 10px', padding: '10px 20px', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Visit CalcuFly.com
        </a>
        <a href="https://calcufly.com/loan-calculator" target="_blank" rel="noopener noreferrer"
           style={{ margin: '0 10px', padding: '10px 20px', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Loan Calculator
        </a>
      </div>

      <MortgageCalculatorWidget />
      <BMICalculatorWidget />
      <InvestmentCalculatorWidget />
      <PercentageCalculatorWidget />

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <p>Explore more calculators:</p>
        <a href="https://calcufly.com/calorie-calculator" target="_blank" rel="noopener noreferrer">Calorie Calculator</a> |
        <a href="https://calcufly.com/retirement-calculator" target="_blank" rel="noopener noreferrer"> Retirement Calculator</a> |
        <a href="https://calcufly.com/unit-converter" target="_blank" rel="noopener noreferrer"> Unit Converter</a>
      </div>
    </div>
  );
};

export default App;
export { CalcuFlyWidget };
