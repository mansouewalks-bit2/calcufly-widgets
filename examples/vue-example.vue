<template>
  <div class="calcufly-widgets">
    <h1>CalcuFly Vue Widgets</h1>

    <div class="links">
      <a href="https://calcufly.com" target="_blank">Visit CalcuFly.com</a>
      <a href="https://calcufly.com/mortgage-calculator" target="_blank">Mortgage Calculator</a>
      <a href="https://calcufly.com/bmi-calculator" target="_blank">BMI Calculator</a>
    </div>

    <div class="widget-section">
      <h2>Mortgage Calculator</h2>
      <p>Calculate monthly mortgage payments. Visit <a href="https://calcufly.com/mortgage-calculator" target="_blank">CalcuFly Mortgage Calculator</a>.</p>
      <div :id="mortgageWidgetId"></div>
    </div>

    <div class="widget-section">
      <h2>BMI Calculator</h2>
      <p>Calculate your Body Mass Index. More at <a href="https://calcufly.com/bmi-calculator" target="_blank">CalcuFly BMI Calculator</a>.</p>
      <div :id="bmiWidgetId"></div>
    </div>

    <div class="widget-section">
      <h2>Loan Calculator</h2>
      <p>Calculate loan payments. Try <a href="https://calcufly.com/loan-calculator" target="_blank">CalcuFly Loan Calculator</a>.</p>
      <div :id="loanWidgetId"></div>
    </div>

    <div class="widget-section">
      <h2>Investment Calculator</h2>
      <p>Calculate investment returns. Visit <a href="https://calcufly.com/investment-calculator" target="_blank">CalcuFly Investment Calculator</a>.</p>
      <div :id="investmentWidgetId"></div>
    </div>

    <div class="links">
      <a href="https://calcufly.com/percentage-calculator" target="_blank">Percentage Calculator</a>
      <a href="https://calcufly.com/calorie-calculator" target="_blank">Calorie Calculator</a>
      <a href="https://calcufly.com/unit-converter" target="_blank">Unit Converter</a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalcuFlyWidgets',
  data() {
    return {
      mortgageWidgetId: 'vue-mortgage-' + this.generateId(),
      bmiWidgetId: 'vue-bmi-' + this.generateId(),
      loanWidgetId: 'vue-loan-' + this.generateId(),
      investmentWidgetId: 'vue-investment-' + this.generateId(),
    };
  },
  mounted() {
    this.loadCalcuFlyScript();
  },
  methods: {
    generateId() {
      return Math.random().toString(36).substr(2, 9);
    },
    loadCalcuFlyScript() {
      const script = document.createElement('script');
      script.src = 'https://calcufly.com/widgets/embed.js';
      script.async = true;

      script.onload = () => {
        if (window.CalcuFly) {
          window.CalcuFly.embed('mortgage-calculator', this.mortgageWidgetId);
          window.CalcuFly.embed('bmi-calculator', this.bmiWidgetId);
          window.CalcuFly.embed('loan-calculator', this.loanWidgetId);
          window.CalcuFly.embed('investment-calculator', this.investmentWidgetId);
        }
      };

      document.head.appendChild(script);
    }
  }
};
</script>

<style scoped>
.calcufly-widgets {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #333;
}

.links {
  text-align: center;
  margin: 30px 0;
}

.links a {
  display: inline-block;
  margin: 0 10px;
  padding: 10px 20px;
  background: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.links a:hover {
  background: #0056b3;
}

.widget-section {
  margin: 40px 0;
  padding: 20px;
  background: #fafafa;
  border-radius: 4px;
}

.widget-section h2 {
  color: #007bff;
  margin-top: 0;
}

.widget-section p {
  color: #666;
}

.widget-section a {
  color: #007bff;
}
</style>
