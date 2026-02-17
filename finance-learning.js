/**
 * Finance Learning Module
 * An interactive command-line tool for learning personal finance concepts.
 */

// ─── Finance Lessons Database ────────────────────────────────────────────────

const lessons = [
  {
    id: 1,
    topic: "Budgeting Basics",
    description: "Learn how to create and manage a personal budget.",
    content: `
A budget is a plan for how you spend your money each month.

The 50/30/20 Rule:
  - 50% of income → Needs (rent, groceries, utilities, insurance)
  - 30% of income → Wants (dining out, entertainment, hobbies)
  - 20% of income → Savings & Debt Repayment

Steps to Create a Budget:
  1. Calculate your total monthly after-tax income.
  2. List all your monthly expenses and categorize them.
  3. Set spending limits for each category.
  4. Track your spending throughout the month.
  5. Review and adjust at month's end.

Key Tip: Pay yourself first — move savings out before you spend.`,
    quiz: [
      {
        question: "In the 50/30/20 rule, what percentage goes to Needs?",
        choices: ["30%", "50%", "20%", "60%"],
        answer: 1,
      },
      {
        question: "What does 'pay yourself first' mean?",
        choices: [
          "Buy what you want before paying bills",
          "Set aside savings before spending on anything else",
          "Pay off your credit card first",
          "Invest in your own business",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 2,
    topic: "Compound Interest",
    description: "Understand how compound interest grows your money over time.",
    content: `
Compound interest is interest calculated on both the initial principal
and the accumulated interest from previous periods.

Formula: A = P × (1 + r/n)^(n×t)

Where:
  P = Principal (starting amount)
  r = Annual interest rate (decimal)
  n = Number of times interest compounds per year
  t = Number of years
  A = Final amount

Example:
  $1,000 at 5% annual interest, compounded monthly, for 10 years:
  A = 1000 × (1 + 0.05/12)^(12×10)
  A = $1,647.01

  You earned $647.01 in interest — without adding a single dollar!

Key Insight: Time is the most powerful factor. Starting early matters
more than the amount you invest.`,
    quiz: [
      {
        question: "What does compound interest calculate interest on?",
        choices: [
          "Only the original principal",
          "Only the accumulated interest",
          "Both the principal and accumulated interest",
          "The inflation rate",
        ],
        answer: 2,
      },
      {
        question: "Which factor has the biggest impact on compound interest growth?",
        choices: [
          "The interest rate",
          "The compounding frequency",
          "Time (how long you invest)",
          "The principal amount",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 3,
    topic: "Emergency Funds",
    description: "Learn why and how to build an emergency fund.",
    content: `
An emergency fund is money set aside for unexpected expenses or
financial hardships (job loss, medical bills, car repairs).

How Much to Save:
  - Starter goal: $1,000 (covers small emergencies)
  - Standard goal: 3–6 months of living expenses
  - Conservative goal: 6–12 months (freelancers, single-income households)

Where to Keep It:
  - High-yield savings account (earns interest, easy to access)
  - Money market account
  - NOT in stocks or investments (too volatile for emergencies)

Building Your Fund:
  1. Set a monthly savings target (even $50/month adds up).
  2. Automate transfers to a separate savings account.
  3. Direct windfalls (tax refunds, bonuses) into the fund.
  4. Cut one discretionary expense and redirect that money.

Rule: Only use it for true emergencies — not vacations or sales.`,
    quiz: [
      {
        question: "What is the standard emergency fund target?",
        choices: [
          "$1,000",
          "1 month of expenses",
          "3–6 months of living expenses",
          "1 year of salary",
        ],
        answer: 2,
      },
      {
        question: "Where should you keep your emergency fund?",
        choices: [
          "In individual stocks",
          "In cryptocurrency",
          "In a high-yield savings account",
          "Under your mattress",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 4,
    topic: "Investing Fundamentals",
    description: "Get started with the basics of investing.",
    content: `
Investing means putting money into assets that you expect to grow
in value over time.

Common Investment Types:
  - Stocks: Ownership shares in a company (higher risk, higher reward)
  - Bonds: Loans to governments/companies (lower risk, steady income)
  - Index Funds: Baskets of stocks that track a market index (diversified)
  - ETFs: Like index funds but traded like stocks on an exchange
  - Real Estate: Property investment (rental income + appreciation)

Key Principles:
  1. Diversification — Don't put all eggs in one basket.
  2. Risk vs. Return — Higher potential returns = higher risk.
  3. Dollar-Cost Averaging — Invest a fixed amount regularly,
     regardless of market price.
  4. Long-term focus — Time in the market beats timing the market.

Getting Started:
  - Open a brokerage account (Fidelity, Vanguard, Schwab, etc.)
  - Start with low-cost index funds (e.g., S&P 500 index fund)
  - Contribute consistently, even small amounts`,
    quiz: [
      {
        question: "What is diversification?",
        choices: [
          "Investing all your money in one stock",
          "Spreading investments across different assets to reduce risk",
          "Only investing in bonds",
          "Timing the market perfectly",
        ],
        answer: 1,
      },
      {
        question: "What is dollar-cost averaging?",
        choices: [
          "Buying stocks only when they're cheap",
          "Converting all investments to dollars",
          "Investing a fixed amount regularly regardless of price",
          "Selling when the market peaks",
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 5,
    topic: "Debt Management",
    description: "Strategies for paying off and managing debt effectively.",
    content: `
Not all debt is equal. Understanding the difference helps you prioritize.

Types of Debt:
  - "Good" debt: Mortgage, student loans (builds assets/income potential)
  - "Bad" debt: High-interest credit cards, payday loans

Two Popular Payoff Strategies:

  Avalanche Method (saves the most money):
    → Pay minimums on all debts
    → Put extra money toward the HIGHEST interest rate debt first
    → Once paid off, roll that payment into the next highest

  Snowball Method (builds motivation):
    → Pay minimums on all debts
    → Put extra money toward the SMALLEST balance first
    → Once paid off, roll that payment into the next smallest

Credit Card Tips:
  - Always pay more than the minimum payment
  - A $5,000 balance at 20% APR with minimum payments takes 25+ years
  - Pay the full statement balance each month to avoid interest entirely

Key Metric — Debt-to-Income Ratio (DTI):
  DTI = Total Monthly Debt Payments / Gross Monthly Income
  - Under 36% is considered healthy
  - Over 43% makes it hard to qualify for a mortgage`,
    quiz: [
      {
        question: "Which payoff method targets the highest interest rate first?",
        choices: [
          "Snowball Method",
          "Avalanche Method",
          "Waterfall Method",
          "Minimum Payment Method",
        ],
        answer: 1,
      },
      {
        question: "What is a healthy debt-to-income ratio?",
        choices: ["Under 10%", "Under 36%", "Under 50%", "Under 75%"],
        answer: 1,
      },
    ],
  },
  {
    id: 6,
    topic: "Retirement Accounts",
    description: "Understand 401(k)s, IRAs, and retirement planning.",
    content: `
Retirement accounts offer tax advantages to help your money grow faster.

Common Account Types:

  401(k) — Employer-sponsored
    - Contributions are pre-tax (Traditional) or post-tax (Roth)
    - 2025 contribution limit: $23,500
    - Many employers match contributions (free money!)
    - Always contribute at least enough to get the full employer match

  IRA (Individual Retirement Account)
    - Traditional IRA: Tax-deductible contributions, taxed on withdrawal
    - Roth IRA: Contributions taxed now, withdrawals are TAX-FREE
    - 2025 contribution limit: $7,000 ($8,000 if 50+)

  Roth vs. Traditional — Rules of Thumb:
    - Expect higher taxes in retirement? → Roth
    - Want a tax break now? → Traditional
    - Young and in a low tax bracket? → Roth is usually better

The Power of Early Retirement Saving:
  - Starting at 25: $300/month at 7% return = ~$1,000,000 by 65
  - Starting at 35: $300/month at 7% return = ~$475,000 by 65
  - 10 years of delay cuts the result by more than half!`,
    quiz: [
      {
        question: "What is the key advantage of a Roth IRA?",
        choices: [
          "Contributions are tax-deductible",
          "No contribution limits",
          "Withdrawals in retirement are tax-free",
          "Employer matching",
        ],
        answer: 2,
      },
      {
        question: "Why should you always get your employer's full 401(k) match?",
        choices: [
          "It's legally required",
          "It's essentially free money added to your retirement",
          "It reduces your taxes to zero",
          "It guarantees investment returns",
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 7,
    topic: "Credit Scores",
    description: "How credit scores work and how to improve yours.",
    content: `
Your credit score is a number (300–850) that represents your
creditworthiness. It affects loan approvals, interest rates, and more.

Score Ranges:
  800–850  Exceptional
  740–799  Very Good
  670–739  Good
  580–669  Fair
  300–579  Poor

What Makes Up Your Score (FICO):
  35% — Payment History (pay on time, every time!)
  30% — Credit Utilization (keep below 30% of your credit limit)
  15% — Length of Credit History (older accounts help)
  10% — Credit Mix (variety of account types)
  10% — New Credit Inquiries (avoid opening many accounts at once)

How to Improve Your Score:
  1. Pay all bills on time — set up autopay.
  2. Keep credit utilization under 30% (under 10% is ideal).
  3. Don't close old credit cards (they help your average age).
  4. Limit hard inquiries (rate-shop within a 14-day window).
  5. Check your credit report annually at annualcreditreport.com
     and dispute any errors.`,
    quiz: [
      {
        question: "What is the biggest factor in your FICO credit score?",
        choices: [
          "Credit utilization",
          "Payment history",
          "Length of credit history",
          "New credit inquiries",
        ],
        answer: 1,
      },
      {
        question: "What credit utilization ratio should you aim to stay under?",
        choices: ["50%", "75%", "30%", "100%"],
        answer: 2,
      },
    ],
  },
  {
    id: 8,
    topic: "Taxes 101",
    description: "Understand how income taxes work in the United States.",
    content: `
The U.S. uses a progressive tax system — you pay higher rates
only on income above each threshold, not on all your income.

2025 Federal Tax Brackets (Single Filer):
  10%    on income up to $11,925
  12%    on income $11,926 – $48,475
  22%    on income $48,476 – $103,350
  24%    on income $103,351 – $197,300
  32%    on income $197,301 – $250,525
  35%    on income $250,526 – $626,350
  37%    on income over $626,350

Key Concepts:
  - Marginal Tax Rate: The rate on your LAST dollar of income
  - Effective Tax Rate: Total tax paid / Total income (always lower)
  - Standard Deduction (2025): $15,000 (single), $30,000 (married)

Common Tax-Saving Strategies:
  1. Max out pre-tax retirement contributions (401k, Traditional IRA)
  2. Use HSA if you have a high-deductible health plan ($4,300 limit)
  3. Claim all eligible deductions and credits
  4. Harvest investment losses to offset gains
  5. Contribute to a 529 plan for education savings

Important: Making more money always means more take-home pay.
Moving into a higher bracket only taxes the income ABOVE that line.`,
    quiz: [
      {
        question: "In a progressive tax system, if you 'move into a higher bracket', what happens?",
        choices: [
          "All your income is taxed at the higher rate",
          "Only the income above the bracket threshold is taxed at the higher rate",
          "You pay a flat percentage on everything",
          "Your tax rate decreases",
        ],
        answer: 1,
      },
      {
        question: "What is your effective tax rate?",
        choices: [
          "The highest bracket you fall into",
          "The rate on your last dollar of income",
          "Total tax paid divided by total income",
          "The standard deduction percentage",
        ],
        answer: 2,
      },
    ],
  },
];

// ─── Calculator Tools ────────────────────────────────────────────────────────

const calculators = {
  compoundInterest(principal, annualRate, compoundsPerYear, years) {
    const amount =
      principal * Math.pow(1 + annualRate / compoundsPerYear, compoundsPerYear * years);
    return {
      finalAmount: round(amount),
      totalInterest: round(amount - principal),
      principal,
      rate: `${(annualRate * 100).toFixed(1)}%`,
      years,
    };
  },

  budgetBreakdown(monthlyIncome) {
    return {
      income: round(monthlyIncome),
      needs: round(monthlyIncome * 0.5),
      wants: round(monthlyIncome * 0.3),
      savings: round(monthlyIncome * 0.2),
    };
  },

  debtPayoff(balance, annualRate, monthlyPayment) {
    let remaining = balance;
    const monthlyRate = annualRate / 12;
    let months = 0;
    let totalInterest = 0;

    if (monthlyPayment <= remaining * monthlyRate) {
      return { error: "Monthly payment is too low to ever pay off this debt." };
    }

    while (remaining > 0 && months < 1200) {
      const interest = remaining * monthlyRate;
      totalInterest += interest;
      remaining = remaining + interest - monthlyPayment;
      months++;
      if (remaining < 0) remaining = 0;
    }

    return {
      months,
      years: round(months / 12),
      totalInterest: round(totalInterest),
      totalPaid: round(balance + totalInterest),
    };
  },

  emergencyFundTarget(monthlyExpenses, monthsCoverage = 6) {
    return {
      target: round(monthlyExpenses * monthsCoverage),
      monthlyExpenses: round(monthlyExpenses),
      monthsCoverage,
    };
  },

  retirementProjection(currentAge, monthlyContribution, currentSavings = 0, annualReturn = 0.07) {
    const retirementAge = 65;
    const years = retirementAge - currentAge;
    if (years <= 0) return { error: "Age must be below 65 for projection." };

    let balance = currentSavings;
    const monthlyReturn = annualReturn / 12;

    for (let m = 0; m < years * 12; m++) {
      balance = balance * (1 + monthlyReturn) + monthlyContribution;
    }

    return {
      projectedBalance: round(balance),
      totalContributed: round(currentSavings + monthlyContribution * 12 * years),
      totalGrowth: round(balance - (currentSavings + monthlyContribution * 12 * years)),
      yearsToRetirement: years,
    };
  },
};

function round(n) {
  return Math.round(n * 100) / 100;
}

// ─── Progress Tracker ────────────────────────────────────────────────────────

class ProgressTracker {
  constructor() {
    this.completed = new Set();
    this.quizScores = {};
  }

  completeLesson(lessonId) {
    this.completed.add(lessonId);
  }

  recordQuiz(lessonId, score, total) {
    this.quizScores[lessonId] = { score, total, percentage: round((score / total) * 100) };
  }

  getSummary() {
    const totalLessons = lessons.length;
    const completedCount = this.completed.size;
    const quizzesTaken = Object.keys(this.quizScores).length;
    let totalScore = 0;
    let totalQuestions = 0;

    for (const s of Object.values(this.quizScores)) {
      totalScore += s.score;
      totalQuestions += s.total;
    }

    return {
      lessonsCompleted: `${completedCount} / ${totalLessons}`,
      quizzesTaken,
      overallQuizScore: totalQuestions > 0 ? `${totalScore}/${totalQuestions} (${round((totalScore / totalQuestions) * 100)}%)` : "N/A",
      completedTopics: lessons.filter((l) => this.completed.has(l.id)).map((l) => l.topic),
      remaining: lessons.filter((l) => !this.completed.has(l.id)).map((l) => l.topic),
    };
  }
}

// ─── Interactive CLI ─────────────────────────────────────────────────────────

const readline = require("readline");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const tracker = new ProgressTracker();

function prompt(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

function printHeader(text) {
  const line = "═".repeat(60);
  console.log(`\n${line}`);
  console.log(`  ${text}`);
  console.log(line);
}

function printDivider() {
  console.log("─".repeat(60));
}

async function showMainMenu() {
  printHeader("FINANCE LEARNING MODULE");
  console.log("\n  1. Browse Lessons");
  console.log("  2. Financial Calculators");
  console.log("  3. View Progress");
  console.log("  4. Quick Reference Guide");
  console.log("  5. Exit\n");

  const choice = await prompt("  Select an option (1-5): ");

  switch (choice.trim()) {
    case "1":
      await browseLessons();
      break;
    case "2":
      await calculatorMenu();
      break;
    case "3":
      showProgress();
      break;
    case "4":
      showQuickReference();
      break;
    case "5":
      console.log("\n  Thanks for learning! Keep building your financial future.\n");
      rl.close();
      return;
    default:
      console.log("\n  Invalid selection. Please try again.");
  }

  await showMainMenu();
}

async function browseLessons() {
  printHeader("LESSONS");
  for (const lesson of lessons) {
    const done = tracker.completed.has(lesson.id) ? " [completed]" : "";
    console.log(`  ${lesson.id}. ${lesson.topic}${done}`);
    console.log(`     ${lesson.description}`);
  }
  console.log(`  0. Back to main menu\n`);

  const choice = await prompt("  Select a lesson (0-" + lessons.length + "): ");
  const num = parseInt(choice.trim(), 10);

  if (num === 0 || isNaN(num)) return;

  const lesson = lessons.find((l) => l.id === num);
  if (!lesson) {
    console.log("  Lesson not found.");
    return;
  }

  await showLesson(lesson);
}

async function showLesson(lesson) {
  printHeader(lesson.topic.toUpperCase());
  console.log(lesson.content);
  printDivider();

  tracker.completeLesson(lesson.id);
  console.log("  Lesson marked as complete!\n");

  const takeQuiz = await prompt("  Take the quiz for this lesson? (y/n): ");
  if (takeQuiz.trim().toLowerCase() === "y") {
    await runQuiz(lesson);
  }
}

async function runQuiz(lesson) {
  printHeader(`QUIZ: ${lesson.topic}`);
  let score = 0;

  for (let i = 0; i < lesson.quiz.length; i++) {
    const q = lesson.quiz[i];
    console.log(`\n  Question ${i + 1}: ${q.question}\n`);
    for (let j = 0; j < q.choices.length; j++) {
      console.log(`    ${j + 1}. ${q.choices[j]}`);
    }

    const answer = await prompt("\n  Your answer (1-" + q.choices.length + "): ");
    const answerIdx = parseInt(answer.trim(), 10) - 1;

    if (answerIdx === q.answer) {
      console.log("  Correct!");
      score++;
    } else {
      console.log(`  Incorrect. The answer is: ${q.choices[q.answer]}`);
    }
  }

  tracker.recordQuiz(lesson.id, score, lesson.quiz.length);
  printDivider();
  console.log(`  Score: ${score}/${lesson.quiz.length} (${round((score / lesson.quiz.length) * 100)}%)`);
}

async function calculatorMenu() {
  printHeader("FINANCIAL CALCULATORS");
  console.log("\n  1. Compound Interest Calculator");
  console.log("  2. 50/30/20 Budget Breakdown");
  console.log("  3. Debt Payoff Estimator");
  console.log("  4. Emergency Fund Target");
  console.log("  5. Retirement Projection");
  console.log("  0. Back to main menu\n");

  const choice = await prompt("  Select a calculator (0-5): ");

  switch (choice.trim()) {
    case "1":
      await compoundInterestCalc();
      break;
    case "2":
      await budgetCalc();
      break;
    case "3":
      await debtCalc();
      break;
    case "4":
      await emergencyCalc();
      break;
    case "5":
      await retirementCalc();
      break;
    case "0":
      return;
    default:
      console.log("  Invalid selection.");
  }
}

async function compoundInterestCalc() {
  printHeader("COMPOUND INTEREST CALCULATOR");
  const principal = parseFloat(await prompt("  Starting amount ($): "));
  const rate = parseFloat(await prompt("  Annual interest rate (%): ")) / 100;
  const compounds = parseInt(await prompt("  Compounds per year (12=monthly): "), 10);
  const years = parseFloat(await prompt("  Number of years: "));

  const result = calculators.compoundInterest(principal, rate, compounds, years);
  printDivider();
  console.log(`  Starting Amount:  $${result.principal.toLocaleString()}`);
  console.log(`  Interest Rate:    ${result.rate}`);
  console.log(`  Time Period:      ${result.years} years`);
  console.log(`  Final Amount:     $${result.finalAmount.toLocaleString()}`);
  console.log(`  Total Interest:   $${result.totalInterest.toLocaleString()}`);
}

async function budgetCalc() {
  printHeader("50/30/20 BUDGET BREAKDOWN");
  const income = parseFloat(await prompt("  Monthly after-tax income ($): "));

  const result = calculators.budgetBreakdown(income);
  printDivider();
  console.log(`  Monthly Income:  $${result.income.toLocaleString()}`);
  console.log(`  Needs (50%):     $${result.needs.toLocaleString()}`);
  console.log(`  Wants (30%):     $${result.wants.toLocaleString()}`);
  console.log(`  Savings (20%):   $${result.savings.toLocaleString()}`);
}

async function debtCalc() {
  printHeader("DEBT PAYOFF ESTIMATOR");
  const balance = parseFloat(await prompt("  Current balance ($): "));
  const rate = parseFloat(await prompt("  Annual interest rate (%): ")) / 100;
  const payment = parseFloat(await prompt("  Monthly payment ($): "));

  const result = calculators.debtPayoff(balance, rate, payment);
  printDivider();
  if (result.error) {
    console.log(`  Error: ${result.error}`);
  } else {
    console.log(`  Time to pay off:    ${result.months} months (~${result.years} years)`);
    console.log(`  Total interest:     $${result.totalInterest.toLocaleString()}`);
    console.log(`  Total paid:         $${result.totalPaid.toLocaleString()}`);
  }
}

async function emergencyCalc() {
  printHeader("EMERGENCY FUND TARGET");
  const expenses = parseFloat(await prompt("  Monthly living expenses ($): "));
  const months = parseInt(await prompt("  Months of coverage (default 6): ") || "6", 10);

  const result = calculators.emergencyFundTarget(expenses, months);
  printDivider();
  console.log(`  Monthly Expenses:  $${result.monthlyExpenses.toLocaleString()}`);
  console.log(`  Coverage:          ${result.monthsCoverage} months`);
  console.log(`  Target Amount:     $${result.target.toLocaleString()}`);
}

async function retirementCalc() {
  printHeader("RETIREMENT PROJECTION");
  const age = parseInt(await prompt("  Current age: "), 10);
  const monthly = parseFloat(await prompt("  Monthly contribution ($): "));
  const current = parseFloat(await prompt("  Current savings ($): ") || "0");

  const result = calculators.retirementProjection(age, monthly, current);
  printDivider();
  if (result.error) {
    console.log(`  Error: ${result.error}`);
  } else {
    console.log(`  Years to retirement:  ${result.yearsToRetirement}`);
    console.log(`  Total contributed:    $${result.totalContributed.toLocaleString()}`);
    console.log(`  Investment growth:    $${result.totalGrowth.toLocaleString()}`);
    console.log(`  Projected balance:    $${result.projectedBalance.toLocaleString()}`);
  }
}

function showProgress() {
  printHeader("YOUR PROGRESS");
  const summary = tracker.getSummary();
  console.log(`\n  Lessons Completed:  ${summary.lessonsCompleted}`);
  console.log(`  Quizzes Taken:      ${summary.quizzesTaken}`);
  console.log(`  Overall Quiz Score: ${summary.overallQuizScore}`);

  if (summary.completedTopics.length > 0) {
    console.log("\n  Completed:");
    summary.completedTopics.forEach((t) => console.log(`    - ${t}`));
  }
  if (summary.remaining.length > 0) {
    console.log("\n  Remaining:");
    summary.remaining.forEach((t) => console.log(`    - ${t}`));
  }
  console.log();
}

function showQuickReference() {
  printHeader("QUICK REFERENCE GUIDE");
  console.log(`
  Key Financial Rules of Thumb:

  Budgeting:      50/30/20 rule (needs/wants/savings)
  Emergency Fund: 3-6 months of living expenses
  Investing:      Start early, diversify, stay consistent
  Debt:           Avalanche (highest rate) or Snowball (smallest balance)
  Retirement:     Get the full employer 401(k) match — it's free money
  Credit Score:   Pay on time, keep utilization under 30%
  Taxes:          Progressive brackets — more income always means more pay

  Quick Formulas:

  Compound Interest:  A = P * (1 + r/n)^(n*t)
  Rule of 72:         Years to double = 72 / interest rate
  DTI Ratio:          Monthly debt payments / Gross monthly income
  `);
}

// ─── Start ───────────────────────────────────────────────────────────────────

console.log("\n  Welcome to the Finance Learning Module!");
console.log("  Learn personal finance concepts, take quizzes, and use calculators.\n");
showMainMenu().catch((err) => {
  console.error("An error occurred:", err);
  rl.close();
});
