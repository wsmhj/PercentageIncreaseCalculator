// Page: /salary-increase-calculator/
// Targets: salary increase calculator, salary increase percentage calculator, raise calculator,
//          pay raise calculator, how much is my raise, new salary after raise
module.exports = {
  slug: 'salary-increase-calculator',
  name: 'Salary Increase Calculator',
  title: 'Salary Increase Calculator - Raise Percentage & New Salary',
  description: 'Free salary increase calculator. Enter your old and new pay to see the raise as a percentage, or apply a raise to see your new salary. Formula and worked examples.',
  lastmod: '2026-12-14',
  stickyLabel: 'Raise',
  terms: { inc: 'raise', dec: 'pay cut', incLabel: 'Salary Increase', decLabel: 'Salary Decrease' },
  h1: 'Salary Increase <span>Calculator</span>',
  heroP: 'Enter your current pay and your new pay to see the raise as a percentage, or enter a raise to see your new salary.',
  calcTitle: 'Your Raise',
  presets: [
    { label: 'Monthly $5,000 → $5,400', o: 5000, n: 5400 },
    { label: 'Yearly $55,000 → $58,300', o: 55000, n: 58300 },
    { label: 'Hourly $18 → $19.80', o: 18, n: 19.8 },
    { label: 'Job offer $62,000 → $70,000', o: 62000, n: 70000 },
  ],
  labels: { orig: 'Current Salary', new: 'New Salary', pct: 'Raise' },
  placeholders: { orig: 'e.g. 5,000', new: 'e.g. 5,400' },
  quick: {
    title: 'Apply a Raise',
    desc: 'What does your pay become after a <strong>Y%</strong> raise?',
    labelBase: 'Current Salary',
    labelPct: 'Raise',
    phBase: 'e.g. 5000',
    phPct: '8',
  },
  seo: `
<h2 class="s-main">How This Salary Increase Calculator Works</h2>

<p>Type your current pay and your new pay, and the salary increase calculator shows the raise as a percentage and as an amount, with the working underneath. It works the same for monthly pay, yearly salary or an hourly rate, as long as both numbers use the same period. If your manager quoted a percentage instead, enter your current pay and the percentage, and the new salary fills in.</p>

<h2>The Salary Increase Formula</h2>

<p>Raise percentage = (New salary − Current salary) ÷ Current salary × 100.</p>

<p>The top part is the size of the raise in money. Dividing by your current pay turns it into a share of what you earned before, and multiplying by 100 makes it a percentage.</p>

<h3>Example: $5,000 a month to $5,400 a month</h3>

<p>Your monthly pay goes from $5,000 to $5,400. The raise is 5,400 − 5,000 = $400. Divide by the old pay: 400 ÷ 5,000 = 0.08. Multiply by 100 and you get 8%. Over a year that is $400 × 12 = $4,800 more, on a salary that was $60,000.</p>

<h2>Working the Other Way: Your Pay After a Raise</h2>

<p>If you know the percentage and want the new figure, multiply your current pay by 1 plus the raise as a decimal:</p>

<p>New salary = Current salary × (1 + Raise ÷ 100).</p>

<p>An 8% raise on $5,000 a month: 5,000 × 1.08 = $5,400. The "Apply a Raise" box above does this in one step, and the salary increase calculator does it too if you fill in the current salary and the raise and leave the new salary empty.</p>

<h3>Finding your old pay from the new one</h3>

<p>Sometimes you only see the new number on a payslip. Divide it by 1 plus the raise: $5,400 ÷ 1.08 = $5,000. Taking 8% off $5,400 instead gives $4,968, which is wrong, because the 8% was worked out on the old salary.</p>

<h2>More Worked Examples</h2>

<table>
<thead><tr><th>Situation</th><th>Before</th><th>After</th><th>Raise</th></tr></thead>
<tbody>
<tr><td>Monthly pay</td><td>$5,000</td><td>$5,400</td><td>8%</td></tr>
<tr><td>Yearly salary</td><td>$55,000</td><td>$58,300</td><td>6%</td></tr>
<tr><td>Hourly rate</td><td>$18.00</td><td>$19.80</td><td>10%</td></tr>
<tr><td>New job offer</td><td>$62,000</td><td>$70,000</td><td>12.90%</td></tr>
</tbody>
</table>

<p>Each row is a preset in the salary increase calculator above, so one click shows the full working.</p>

<h2>Is My Raise Keeping Up with Inflation?</h2>

<p>A raise only makes you better off if it beats the rise in prices. To compare, divide 1 plus your raise by 1 plus inflation and subtract 1. An 8% raise in a year with 3% inflation is 1.08 ÷ 1.03 − 1 ≈ 4.85% in real terms. A 3% raise in that same year leaves you roughly where you were.</p>

<h2>Monthly, Yearly and Hourly Pay</h2>

<p>The percentage is the same whichever period you use, as long as both numbers match. $5,000 → $5,400 a month and $60,000 → $64,800 a year both give 8%. Mixing them, for example an old monthly figure against a new yearly one, is the most common reason a result looks absurd. For hourly pay at 40 hours a week, multiply by 2,080 to get a rough yearly figure.</p>

<h2>Several Raises Over the Years</h2>

<p>Raises compound: a 5% raise followed by another 5% raise is 10.25% in total, not 10%, and a single calculation covers only one raise. Use the <a href="#chained">Chained Changes</a> tool on this page to stack several years of raises and see the real total.</p>
`,
  faq: [
    { q: 'How do I calculate my salary increase percentage?', a: 'Subtract your old salary from your new salary, divide by the old salary, and multiply by 100. Going from $5,000 to $5,400 a month is 400 ÷ 5,000 × 100 = 8%.' },
    { q: 'How much is an 8% raise on $5,000?', a: '$5,000 × 0.08 = $400, so the new pay is $5,400. On a yearly basis that is $4,800 more.' },
    { q: 'How do I find my salary before a raise?', a: 'Divide the new salary by 1 plus the raise as a decimal. After an 8% raise to $5,400, the old salary was 5,400 ÷ 1.08 = $5,000.' },
    { q: 'Does the salary increase calculator work for hourly pay?', a: 'Yes. Enter the old and new hourly rate; the percentage is the same as for the yearly equivalent, as long as your hours stay the same.' },
    { q: 'Can the salary increase calculator show a pay cut?', a: 'Yes. If the new salary is lower, the result turns red and is labelled a pay cut. Going from $5,000 to $4,600 a month is an 8% pay cut.' },
    { q: 'Is the raise before or after tax?', a: 'Use the same basis for both numbers. If you enter gross pay, you get the gross raise. Take-home pay can rise by a slightly different percentage because of tax brackets and deductions.' },
  ],
};
