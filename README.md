# CalcuFly Widgets

Embeddable calculator widgets for your website. Integrate powerful calculators from [CalcuFly.com](https://calcufly.com) into your site with just a few lines of code.

## 🚀 Quick Start

Add a calculator to your website in seconds:

```html
<div id="calcufly-mortgage-widget"></div>
<script src="https://calcufly.com/widgets/embed.js"></script>
<script>
  CalcuFly.embed('mortgage-calculator', 'calcufly-mortgage-widget');
</script>
```

## 📊 Available Calculators

### Financial Calculators

#### Mortgage Calculator
Embed a complete mortgage calculator with amortization schedule.

**[Try it online](https://calcufly.com/mortgage-calculator)**

```html
<div id="mortgage-calc"></div>
<script src="https://calcufly.com/widgets/embed.js"></script>
<script>
  CalcuFly.embed('mortgage-calculator', 'mortgage-calc');
</script>
```

#### Loan Calculator
Calculate payments for any type of loan.

**[Try it online](https://calcufly.com/loan-calculator)**

```html
<div id="loan-calc"></div>
<script>
  CalcuFly.embed('loan-calculator', 'loan-calc');
</script>
```

#### Investment Calculator
Calculate investment returns and compound growth.

**[Try it online](https://calcufly.com/investment-calculator)**

```html
<div id="investment-calc"></div>
<script>
  CalcuFly.embed('investment-calculator', 'investment-calc');
</script>
```

#### Retirement Calculator
Plan your retirement with detailed projections.

**[Try it online](https://calcufly.com/retirement-calculator)**

```html
<div id="retirement-calc"></div>
<script>
  CalcuFly.embed('retirement-calculator', 'retirement-calc');
</script>
```

### Health & Fitness Calculators

#### BMI Calculator
Calculate Body Mass Index instantly.

**[Try it online](https://calcufly.com/bmi-calculator)**

```html
<div id="bmi-calc"></div>
<script>
  CalcuFly.embed('bmi-calculator', 'bmi-calc');
</script>
```

#### Calorie Calculator
Calculate daily caloric needs based on activity level.

**[Try it online](https://calcufly.com/calorie-calculator)**

```html
<div id="calorie-calc"></div>
<script>
  CalcuFly.embed('calorie-calculator', 'calorie-calc');
</script>
```

#### BMR Calculator
Calculate your Basal Metabolic Rate.

**[Try it online](https://calcufly.com/bmr-calculator)**

```html
<div id="bmr-calc"></div>
<script>
  CalcuFly.embed('bmr-calculator', 'bmr-calc');
</script>
```

### Math & Conversion Calculators

#### Percentage Calculator
All percentage calculations in one widget.

**[Try it online](https://calcufly.com/percentage-calculator)**

```html
<div id="percentage-calc"></div>
<script>
  CalcuFly.embed('percentage-calculator', 'percentage-calc');
</script>
```

#### Unit Converter
Convert between different units of measurement.

**[Try it online](https://calcufly.com/unit-converter)**

```html
<div id="unit-converter"></div>
<script>
  CalcuFly.embed('unit-converter', 'unit-converter');
</script>
```

#### Area Calculator
Calculate areas of various shapes.

**[Try it online](https://calcufly.com/area-calculator)**

```html
<div id="area-calc"></div>
<script>
  CalcuFly.embed('area-calculator', 'area-calc');
</script>
```

## 🎨 Customization

### Widget Options

Customize the appearance and behavior of your widgets:

```javascript
CalcuFly.embed('mortgage-calculator', 'mortgage-calc', {
  theme: 'light', // 'light' or 'dark'
  primaryColor: '#007bff',
  width: '100%',
  height: 'auto',
  showTitle: true,
  showBranding: true
});
```

### Responsive Design

All widgets are fully responsive and mobile-friendly by default.

```html
<div id="responsive-calc" style="max-width: 600px; margin: 0 auto;"></div>
<script>
  CalcuFly.embed('bmi-calculator', 'responsive-calc', {
    width: '100%'
  });
</script>
```

## 📚 Full Calculator List

Visit [CalcuFly.com](https://calcufly.com) to explore all available calculators:

### Financial
- [Mortgage Calculator](https://calcufly.com/mortgage-calculator)
- [Loan Calculator](https://calcufly.com/loan-calculator)
- [Auto Loan Calculator](https://calcufly.com/auto-loan-calculator)
- [Investment Calculator](https://calcufly.com/investment-calculator)
- [Compound Interest Calculator](https://calcufly.com/compound-interest-calculator)
- [Retirement Calculator](https://calcufly.com/retirement-calculator)
- [Savings Calculator](https://calcufly.com/savings-calculator)
- [Tax Calculator](https://calcufly.com/tax-calculator)
- [Salary Calculator](https://calcufly.com/salary-calculator)

### Health & Fitness
- [BMI Calculator](https://calcufly.com/bmi-calculator)
- [BMR Calculator](https://calcufly.com/bmr-calculator)
- [Calorie Calculator](https://calcufly.com/calorie-calculator)
- [Body Fat Calculator](https://calcufly.com/body-fat-calculator)
- [Ideal Weight Calculator](https://calcufly.com/ideal-weight-calculator)
- [Macro Calculator](https://calcufly.com/macro-calculator)

### Math & Conversions
- [Percentage Calculator](https://calcufly.com/percentage-calculator)
- [Unit Converter](https://calcufly.com/unit-converter)
- [Area Calculator](https://calcufly.com/area-calculator)
- [Volume Calculator](https://calcufly.com/volume-calculator)
- [Length Converter](https://calcufly.com/length-converter)
- [Weight Converter](https://calcufly.com/weight-converter)
- [Temperature Converter](https://calcufly.com/temperature-converter)

### Other Tools
- [Age Calculator](https://calcufly.com/age-calculator)
- [Date Calculator](https://calcufly.com/date-calculator)
- [GPA Calculator](https://calcufly.com/gpa-calculator)
- [Grade Calculator](https://calcufly.com/grade-calculator)
- [Tip Calculator](https://calcufly.com/tip-calculator)
- [Discount Calculator](https://calcufly.com/discount-calculator)

## 🔧 Advanced Usage

### React Integration

```jsx
import { useEffect } from 'react';

function MortgageWidget() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://calcufly.com/widgets/embed.js';
    script.async = true;
    script.onload = () => {
      window.CalcuFly.embed('mortgage-calculator', 'react-mortgage-calc');
    };
    document.body.appendChild(script);
  }, []);

  return <div id="react-mortgage-calc"></div>;
}
```

### Vue Integration

```vue
<template>
  <div id="vue-bmi-calc"></div>
</template>

<script>
export default {
  mounted() {
    const script = document.createElement('script');
    script.src = 'https://calcufly.com/widgets/embed.js';
    script.onload = () => {
      window.CalcuFly.embed('bmi-calculator', 'vue-bmi-calc');
    };
    document.head.appendChild(script);
  }
}
</script>
```

### Angular Integration

```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-calculator',
  template: '<div id="angular-calc"></div>'
})
export class CalculatorComponent implements OnInit {
  ngOnInit() {
    const script = document.createElement('script');
    script.src = 'https://calcufly.com/widgets/embed.js';
    script.onload = () => {
      (window as any).CalcuFly.embed('loan-calculator', 'angular-calc');
    };
    document.body.appendChild(script);
  }
}
```

## 📖 Examples

Check out the `/examples` directory for complete working examples:

- Basic HTML integration
- React component
- Vue component
- Angular component
- WordPress plugin
- Custom styling

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Main Website**: [CalcuFly.com](https://calcufly.com)
- **NPM Package**: [calcufly-formulas](https://www.npmjs.com/package/calcufly-formulas)
- **GitHub**: [CalcuFly Widgets](https://github.com/mansouewalks-bit2/calcufly-widgets)
- **Documentation**: [CalcuFly Docs](https://calcufly.com/docs)

## 💬 Support

For questions or support, visit [CalcuFly.com](https://calcufly.com) or open an issue on GitHub.

---

Made with ❤️ by the CalcuFly team
