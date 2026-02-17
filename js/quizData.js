/* Quiz Data - All Modules */
window.QUIZ_DATA={
// Module 1
"1-1":{title:"The Income Statement",questions:[
{question:"What is Gross Profit?",options:["Revenue minus COGS","Revenue minus all expenses","Net income plus taxes","EBITDA minus depreciation"],correct:0,explanation:"Gross Profit = Revenue - Cost of Goods Sold."},
{question:"Which margin measures core business profitability before interest and taxes?",options:["Net margin","Gross margin","Operating margin","EBITDA margin"],correct:2,explanation:"Operating margin = EBIT / Revenue, reflecting core operations."},
{question:"What is the 'bottom line' of the income statement?",options:["Revenue","Gross profit","Operating income","Net income"],correct:3,explanation:"Net income is the bottom line — what remains after all expenses."},
{question:"If revenue is $500M and COGS is $200M, what is the gross margin?",options:["40%","60%","30%","70%"],correct:1,explanation:"Gross margin = ($500M - $200M) / $500M = 60%."}
]},
"1-2":{title:"The Balance Sheet",questions:[
{question:"What is the fundamental accounting equation?",options:["Assets = Liabilities + Equity","Assets = Revenue - Expenses","Equity = Assets + Liabilities","Revenue = Assets - Liabilities"],correct:0,explanation:"Assets = Liabilities + Shareholders' Equity must always balance."},
{question:"Which of these is a current asset?",options:["Goodwill","PP&E","Accounts receivable","Long-term investments"],correct:2,explanation:"Accounts receivable converts to cash within one year."},
{question:"What are retained earnings?",options:["Cash in the bank","Accumulated profits not paid as dividends","Total revenue earned","Shares issued to investors"],correct:1,explanation:"Retained earnings are cumulative profits kept in the business."},
{question:"Book value often diverges from market value because:",options:["GAAP requires market pricing","Intangible assets like IP may not be reflected","The balance sheet updates daily","Equity always equals market cap"],correct:1,explanation:"Valuable intangibles (brands, IP) may not appear on the balance sheet."}
]},
"1-3":{title:"Cash Flow Statement",questions:[
{question:"What is Free Cash Flow?",options:["Net income minus dividends","Cash from operations minus CapEx","Revenue minus all expenses","EBITDA minus interest"],correct:1,explanation:"FCF = Cash from Operations - Capital Expenditures."},
{question:"Depreciation is added back in CFO because:",options:["It increases cash","It is a non-cash expense","It reduces taxes","It is an investing activity"],correct:1,explanation:"D&A reduces net income but doesn't use cash, so it's added back."},
{question:"Which section includes dividend payments?",options:["Operating","Investing","Financing","None of these"],correct:2,explanation:"Dividends are cash flows between the company and shareholders (financing)."},
{question:"Why is cash flow harder to manipulate than earnings?",options:["It uses different accounting standards","Cash either exists or it doesn't","The SEC monitors it more closely","It excludes international operations"],correct:1,explanation:"Accounting choices affect earnings, but cash movements are concrete."}
]},
"1-4":{title:"GAAP vs. Non-GAAP",questions:[
{question:"What does GAAP stand for?",options:["General Audit & Accounting Procedures","Generally Accepted Accounting Principles","Global Association of Accounting Professionals","Government Approved Accounting Practices"],correct:1,explanation:"Generally Accepted Accounting Principles — US accounting standards."},
{question:"Which is a common non-GAAP adjustment?",options:["Revenue recognition","Adding back stock-based compensation","Recording cost of goods sold","Calculating gross profit"],correct:1,explanation:"Companies often exclude SBC arguing it's non-cash, though it dilutes shareholders."},
{question:"A widening gap between GAAP and non-GAAP earnings suggests:",options:["Improving business quality","More conservative accounting","Potentially hidden deterioration","Higher dividend capacity"],correct:2,explanation:"Growing adjustments may mask declining fundamentals."},
{question:"WeWork's 'Community Adjusted EBITDA' excluded:",options:["Only interest and taxes","Marketing expenses","Building costs — their largest expense","Employee salaries"],correct:2,explanation:"WeWork excluded building costs to make an unprofitable business look healthy."}
]},
"1-5":{title:"Revenue Recognition & Accruals",questions:[
{question:"Under ASC 606, revenue is recognized when:",options:["Cash is received","A contract is signed","Performance obligations are satisfied","The fiscal year ends"],correct:2,explanation:"Revenue is recognized when the company satisfies its performance obligations."},
{question:"Deferred revenue represents:",options:["Revenue earned but not collected","Cash received for services not yet delivered","Bad debt expense","Prepaid expenses"],correct:1,explanation:"Deferred revenue = cash received but not yet earned."},
{question:"Rising accounts receivable growing faster than revenue may indicate:",options:["Strong customer demand","Premature revenue recognition","Improved cash collection","Lower operating costs"],correct:1,explanation:"This classic red flag may mean channel stuffing or aggressive recognition."},
{question:"Accrual accounting records transactions when they:",options:["Are paid in cash","Occur, regardless of cash timing","Are approved by auditors","Appear on bank statements"],correct:1,explanation:"Accrual accounting records events when they happen, not when cash moves."}
]},
"1-6":{title:"Depreciation & Amortization",questions:[
{question:"Straight-line depreciation means:",options:["Accelerated expense in early years","Equal expense each year","Expense based on usage","No expense until disposal"],correct:1,explanation:"Straight-line spreads cost evenly over the asset's useful life."},
{question:"Goodwill is:",options:["Amortized over 20 years","Depreciated annually","Tested for impairment, not amortized","Expensed immediately"],correct:2,explanation:"Goodwill is tested annually for impairment, not amortized."},
{question:"A goodwill write-down signals that:",options:["The company is growing","An acquisition target exceeded expectations","The company overpaid for an acquisition","Tax benefits are increasing"],correct:2,explanation:"Impairment means the acquired business is worth less than what was paid."},
{question:"Amortization applies to:",options:["Tangible assets like buildings","Intangible assets like patents","Cash and equivalents","Accounts receivable"],correct:1,explanation:"Amortization spreads the cost of intangible assets over their useful lives."}
]},
"1-7":{title:"Reading SEC Filings",questions:[
{question:"Which filing contains complete annual financial statements?",options:["10-Q","8-K","10-K","13-F"],correct:2,explanation:"The 10-K is the comprehensive annual report with audited financials."},
{question:"A 13-F filing shows:",options:["Quarterly earnings","Executive compensation","Institutional investor holdings","Insider transactions"],correct:2,explanation:"13-F reveals what hedge funds and institutions own."},
{question:"Where should analysts focus most in a 10-K?",options:["Cover page","Table of contents","Notes to financial statements","Exhibit list"],correct:2,explanation:"Footnotes contain critical details: accounting policies, debt terms, off-balance-sheet items."},
{question:"An 8-K is filed:",options:["Annually","Quarterly","When material events occur","Monthly"],correct:2,explanation:"8-K reports material events like acquisitions, leadership changes, or earnings."}
]},
"1-8":{title:"Earnings Calls & Guidance",questions:[
{question:"Stock price reaction to earnings depends primarily on:",options:["Absolute revenue numbers","Results vs. expectations","The CEO's tone of voice","Trading volume that day"],correct:1,explanation:"It's the beat or miss relative to consensus that drives price action."},
{question:"'Challenging macro environment' on an earnings call usually means:",options:["Exciting growth opportunities","Business conditions are deteriorating","The company is expanding internationally","New products are launching"],correct:1,explanation:"This is a common euphemism for poor business conditions."},
{question:"What is guidance?",options:["SEC regulatory requirements","Management's forward-looking financial projections","Analyst consensus estimates","Historical financial data"],correct:1,explanation:"Guidance is management's own forecast for future performance."},
{question:"When management dodges specific analyst questions, it typically suggests:",options:["The answer is obvious","There's something they don't want to disclose","They didn't prepare","The question was irrelevant"],correct:1,explanation:"Non-answers often signal uncomfortable truths management wants to avoid."}
]},
// Module 2
"2-1":{title:"Liquidity Ratios",questions:[
{question:"What does the current ratio measure?",options:["Long-term solvency","Ability to pay short-term obligations","Profitability","Revenue growth"],correct:1,explanation:"Current ratio = Current Assets / Current Liabilities."},
{question:"The quick ratio excludes inventory because:",options:["Inventory is always worthless","Inventory may not be easily liquidated","Inventory is a long-term asset","GAAP requires it"],correct:1,explanation:"Inventory may take time to sell, especially in distress."},
{question:"A current ratio above 3.0 may indicate:",options:["Excellent financial health","Inefficient use of assets","Imminent bankruptcy","High profitability"],correct:1,explanation:"Too much cash or inventory sitting idle suggests inefficiency."},
{question:"Which is the most conservative liquidity measure?",options:["Current ratio","Quick ratio","Cash ratio","Debt-to-equity"],correct:2,explanation:"Cash ratio only uses cash & equivalents vs. current liabilities."}
]},
"2-2":{title:"Profitability Ratios",questions:[
{question:"What does ROIC measure?",options:["Stock price performance","Return on all invested capital vs. cost of capital","Cash in the bank","Revenue growth rate"],correct:1,explanation:"ROIC above WACC means the company creates value; below destroys it."},
{question:"DuPont analysis decomposes ROE into:",options:["Revenue, expenses, and taxes","Margin, turnover, and leverage","Assets, liabilities, and equity","Growth, value, and momentum"],correct:1,explanation:"ROE = Net Margin × Asset Turnover × Equity Multiplier."},
{question:"Warren Buffett looks for consistent ROE above:",options:["5%","10%","15%","25%"],correct:2,explanation:"Buffett targets companies with sustainable ROE above 15%."},
{question:"High ROE from leverage is:",options:["Always good","Risk-free","Potentially risky","Impossible"],correct:2,explanation:"Leverage-driven ROE amplifies both gains and losses."}
]},
"2-3":{title:"Leverage & Solvency Ratios",questions:[
{question:"Net Debt / EBITDA above 6x is considered:",options:["Conservative","Moderate","Aggressive","Danger zone"],correct:3,explanation:"Above 6x debt/EBITDA signals serious leverage risk."},
{question:"Interest coverage below 1.5x means:",options:["The company has excess cash","Interest payments are easily covered","The company may struggle to pay interest","Debt is decreasing"],correct:2,explanation:"Below 1.5x means earnings barely cover interest expense."},
{question:"Lehman Brothers failed because of:",options:["Low revenue","30x+ leverage with falling asset values","Too much cash","Regulatory changes"],correct:1,explanation:"At 30x leverage, a 3% asset decline wiped out all equity."},
{question:"Why do utilities carry more debt than tech companies?",options:["They have higher growth","Their stable cash flows support debt service","They don't pay taxes","Regulation requires it"],correct:1,explanation:"Predictable utility cash flows can reliably service higher debt levels."}
]},
"2-4":{title:"Efficiency & Activity Ratios",questions:[
{question:"What does the Cash Conversion Cycle measure?",options:["Time to convert inventory to cash","Total cash in the business","Annual cash flow","Dividend payout timing"],correct:0,explanation:"CCC = DSO + DIO - DPO. Days to convert inventory investment back to cash."},
{question:"Amazon's negative CCC means:",options:["They lose money on every sale","They collect from customers before paying suppliers","Their inventory is worthless","They have no accounts receivable"],correct:1,explanation:"Negative CCC = cash from customers before supplier payments are due."},
{question:"Rising Days Sales Outstanding may signal:",options:["Faster customer payments","Customers struggling to pay","Improved cash management","Lower revenue"],correct:1,explanation:"Rising DSO suggests collection issues or loosened credit terms."},
{question:"Asset turnover measures:",options:["How fast assets depreciate","How efficiently assets generate revenue","Total asset value","Asset quality"],correct:1,explanation:"Asset Turnover = Revenue / Total Assets."}
]},
"2-5":{title:"Valuation Multiples",questions:[
{question:"EV/EBITDA is preferred over P/E because it is:",options:["Simpler to calculate","Capital-structure neutral","Always lower","Required by the SEC"],correct:1,explanation:"EV/EBITDA is comparable across companies with different debt levels."},
{question:"P/S ratio is best used for:",options:["Mature dividend stocks","Unprofitable high-growth companies","Banks","Utilities"],correct:1,explanation:"P/S works when earnings don't exist yet."},
{question:"A P/E of 30 is cheap if:",options:["The company pays dividends","The company is growing at 50% annually","The industry average is 35","The stock price is low"],correct:1,explanation:"Multiples must be evaluated relative to growth expectations."},
{question:"Enterprise Value equals:",options:["Market cap only","Market cap + debt - cash","Total assets","Revenue times P/S"],correct:1,explanation:"EV = Market Cap + Debt - Cash, representing total firm value."}
]},
"2-6":{title:"Comparable Company Analysis",questions:[
{question:"The core assumption of comps is:",options:["All companies are identical","Similar companies should trade at similar valuations","Bigger companies are always worth more","Historical prices predict future prices"],correct:1,explanation:"Comps relies on the principle that similar businesses deserve similar valuations."},
{question:"Good comparable companies should have similar:",options:["Names","Industry, size, growth, and margins","Stock prices","Number of employees"],correct:1,explanation:"Quality comps match on industry, size, growth rate, margin profile, and business model."},
{question:"Cherry-picking only the highest-valued comps is:",options:["Best practice","Intellectually dishonest","Required for sell-side","Conservative"],correct:1,explanation:"Selecting biased comps undermines credibility and will be challenged."},
{question:"To get equity value from enterprise value, you:",options:["Add net debt","Subtract net debt","Multiply by shares outstanding","Divide by revenue"],correct:1,explanation:"Equity Value = Enterprise Value - Net Debt."}
]},
"2-7":{title:"Putting It All Together",questions:[
{question:"Revenue growing while cash flow declines is a:",options:["Positive signal","Normal pattern","Red flag","Sign of expansion"],correct:2,explanation:"Divergence between revenue and cash flow suggests earnings quality issues."},
{question:"The most important single metric for valuation is:",options:["Revenue","EBITDA","Free cash flow","Gross profit"],correct:2,explanation:"FCF is the cash available to all stakeholders — the basis of intrinsic value."},
{question:"Frequent 'one-time' charges suggest:",options:["Conservative accounting","Recurring problems disguised as unusual","Strong earnings quality","Tax optimization"],correct:1,explanation:"If charges recur every year, they're not truly one-time."},
{question:"ROIC above the cost of capital means:",options:["The stock is cheap","The company creates value","Revenue is growing","Debt is decreasing"],correct:1,explanation:"ROIC > WACC = value creation; ROIC < WACC = value destruction."}
]},
// Module 3
"3-1":{title:"Essential Functions & Shortcuts",questions:[
{question:"INDEX/MATCH is superior to VLOOKUP because it:",options:["Is newer","Handles left lookups and doesn't break when columns change","Runs faster on small datasets","Is required by banks"],correct:1,explanation:"INDEX/MATCH is more flexible and robust than VLOOKUP."},
{question:"What does F4 do in Excel?",options:["Save the file","Toggle absolute/relative cell references","Open format dialog","Delete cell contents"],correct:1,explanation:"F4 cycles through $A$1, A$1, $A1, A1 reference types."},
{question:"SUMIFS is used for:",options:["Simple addition","Conditional aggregation with multiple criteria","Looking up values","Creating charts"],correct:1,explanation:"SUMIFS sums values matching multiple conditions."},
{question:"Blue font in financial models indicates:",options:["Formulas","Hard-coded inputs and assumptions","Links to other sheets","Error cells"],correct:1,explanation:"Blue = inputs/assumptions is the universal financial modeling convention."}
]},
"3-2":{title:"Financial Statement Modeling",questions:[
{question:"In a three-statement model, net income flows to:",options:["Cash flow statement only","Retained earnings on the balance sheet","Revenue on the income statement","Accounts payable"],correct:1,explanation:"Net income increases retained earnings, linking IS to BS."},
{question:"If your balance sheet doesn't balance, the most common cause is:",options:["Wrong tax rate","Retained earnings not flowing correctly","Incorrect revenue growth","Missing depreciation"],correct:1,explanation:"Retained earnings linkage errors are the #1 cause of balance sheet issues."},
{question:"Ending cash on the CFS must equal:",options:["Net income","Cash on the balance sheet","Total assets","Revenue"],correct:1,explanation:"The cash flow statement reconciles to the balance sheet cash balance."},
{question:"All assumptions should be:",options:["Hidden in formulas","On a dedicated assumptions tab","In separate files","Memorized"],correct:1,explanation:"Centralizing assumptions on one tab makes the model transparent and auditable."}
]},
"3-3":{title:"Sensitivity & Scenario Analysis",questions:[
{question:"A two-way data table varies:",options:["One input","Two inputs simultaneously","Three inputs","No inputs"],correct:1,explanation:"Two-way tables show output across combinations of two changing inputs."},
{question:"The goal of scenario analysis is to:",options:["Predict which scenario will happen","Understand the range and asymmetry of outcomes","Prove the base case is right","Eliminate uncertainty"],correct:1,explanation:"Understanding upside vs. downside asymmetry drives investment decisions."},
{question:"In a bull/base/bear framework, hedge funds focus on:",options:["Only the bull case","Only the base case","Risk/reward asymmetry across scenarios","The average of all three"],correct:2,explanation:"Is the upside from bull larger than downside from bear? That's the key question."},
{question:"Sensitivity tables are essential for DCF models because:",options:["They look professional","Small input changes create large output swings","The SEC requires them","They reduce model complexity"],correct:1,explanation:"Terminal value and WACC assumptions have outsized impact on DCF outputs."}
]},
"3-4":{title:"Charts & Data Visualization",questions:[
{question:"The 'so what' test for charts means:",options:["Charts must have titles","The insight should be immediately obvious","Charts need footnotes","Data must be sourced"],correct:1,explanation:"A reader should instantly understand the key takeaway."},
{question:"3D charts should be avoided in finance because they:",options:["Are hard to create","Distort values","Use too much ink","Are outdated"],correct:1,explanation:"3D effects make it difficult to accurately read values."},
{question:"Waterfall charts are best for:",options:["Time series data","Bridge analysis showing component contributions","Correlation analysis","Geographic data"],correct:1,explanation:"Waterfall charts show how individual items build to a total (e.g., EBITDA bridge)."},
{question:"A y-axis starting at a misleading value can:",options:["Improve readability","Exaggerate trends","Save chart space","Follow best practices"],correct:1,explanation:"Truncating the y-axis can make small changes look dramatic."}
]},
"3-5":{title:"Pivot Tables & Power Query",questions:[
{question:"Pivot Tables are best for:",options:["Creating formulas","Summarizing and analyzing large datasets","Writing VBA code","Building charts only"],correct:1,explanation:"Pivot Tables aggregate and explore data without manual formulas."},
{question:"Power Query automates:",options:["Chart formatting","Data import and transformation","VBA debugging","Cell formatting"],correct:1,explanation:"Power Query handles importing, cleaning, and transforming data from multiple sources."},
{question:"Alt+N+V in Excel creates a:",options:["New workbook","Pivot table","Chart","Macro"],correct:1,explanation:"Alt+N+V is the keyboard shortcut to create a new pivot table."},
{question:"Calculated fields in pivot tables allow:",options:["Custom metrics beyond standard aggregations","Formatting changes","Data import","Conditional formatting"],correct:0,explanation:"Calculated fields let you create custom formulas within pivot tables."}
]},
"3-6":{title:"VBA & Macros for Finance",questions:[
{question:"When should you use VBA over Python?",options:["For API calls","When the output lives in Excel and users interact with it","For machine learning","For web scraping"],correct:1,explanation:"VBA is best when the workflow and output are Excel-native."},
{question:"'For Each' in VBA is used to:",options:["Define variables","Iterate through collections like ranges","Create charts","Format cells"],correct:1,explanation:"For Each loops through each item in a collection (cells, sheets, etc.)."},
{question:"Why should you never enable macros from unknown sources?",options:["They slow down Excel","They can access your file system and data","They change formatting","They require internet"],correct:1,explanation:"Malicious VBA can access files and sensitive financial data."},
{question:"Common VBA finance uses include:",options:["Social media posting","Automated report generation and data cleanup","Video editing","Email marketing"],correct:1,explanation:"VBA automates repetitive Excel tasks like reports and data processing."}
]},
"3-7":{title:"Monte Carlo Simulation",questions:[
{question:"Monte Carlo simulation uses:",options:["Deterministic formulas only","Random sampling to model uncertainty","Historical averages only","Single-point estimates"],correct:1,explanation:"Random sampling across probability distributions maps possible outcomes."},
{question:"NORM.INV(RAND(), mean, stdev) generates:",options:["Uniform random numbers","Normally distributed random numbers","Fixed values","Sequential numbers"],correct:1,explanation:"This Excel formula creates random numbers following a normal distribution."},
{question:"Value at Risk (VaR) represents:",options:["Expected return","Maximum expected loss at a given confidence level","Average portfolio return","Total portfolio value"],correct:1,explanation:"VaR quantifies the worst expected loss at a confidence level (e.g., 95%)."},
{question:"Monte Carlo's primary value is:",options:["Predicting exact outcomes","Understanding the shape and range of risk","Eliminating uncertainty","Replacing fundamental analysis"],correct:1,explanation:"It maps the landscape of possibilities rather than predicting a single outcome."}
]},
// Module 4
"4-1":{title:"Discounted Cash Flow (DCF)",questions:[
{question:"A DCF values a company based on:",options:["Current stock price","Present value of future free cash flows","Book value of assets","Historical earnings"],correct:1,explanation:"DCF = present value of all projected future free cash flows."},
{question:"What percentage of DCF value typically comes from terminal value?",options:["10-20%","30-40%","50-60%","70-80%"],correct:3,explanation:"Terminal value is 70-80% of total DCF value — the most uncertain part."},
{question:"WACC is used as the:",options:["Growth rate","Discount rate","Tax rate","Inflation rate"],correct:1,explanation:"WACC is the rate used to discount future cash flows to present value."},
{question:"Equity Value in a DCF equals:",options:["Enterprise Value + Net Debt","Enterprise Value - Net Debt","Market Cap + Cash","Revenue × Multiple"],correct:1,explanation:"Equity Value = Enterprise Value minus Net Debt."}
]},
"4-2":{title:"LBO Modeling",questions:[
{question:"An LBO is primarily financed with:",options:["All equity","Mostly debt (60-80%)","Government grants","Retained earnings"],correct:1,explanation:"LBOs use 60-80% debt to amplify equity returns."},
{question:"The three sources of LBO returns are:",options:["Revenue, profit, and cash","EBITDA growth, multiple expansion, and debt paydown","Interest, dividends, and buybacks","Leverage, risk, and timing"],correct:1,explanation:"PE returns come from growing EBITDA, selling at higher multiples, and paying down debt."},
{question:"MOIC stands for:",options:["Measure of Internal Costs","Multiple on Invested Capital","Margin of Investment Coverage","Method of Income Calculation"],correct:1,explanation:"MOIC = Exit Equity Value / Entry Equity Investment."},
{question:"Best LBO candidates have:",options:["High growth and high CapEx","Stable cash flows and low CapEx","Negative earnings","Highly cyclical revenue"],correct:1,explanation:"Stable, predictable cash flows with low CapEx can reliably service debt."}
]},
"4-3":{title:"M&A Modeling",questions:[
{question:"An accretive deal means:",options:["The acquirer's EPS decreases","The acquirer's EPS increases","The target's stock drops","The deal uses only cash"],correct:1,explanation:"Accretive = pro forma EPS higher than acquirer's standalone EPS."},
{question:"Studies show what percentage of M&A deals destroy value for acquirers?",options:["10-20%","30-40%","60-80%","90-100%"],correct:2,explanation:"60-80% of deals destroy acquirer value — the winner's curse is real."},
{question:"A typical purchase premium over market price is:",options:["0-5%","10-15%","20-40%","50-75%"],correct:2,explanation:"Acquirers typically pay 20-40% above the target's trading price."},
{question:"Goodwill in M&A equals:",options:["Book value of assets","Purchase price minus fair value of net assets","Revenue of the target","Market cap of the acquirer"],correct:1,explanation:"Goodwill = premium paid above fair value of identifiable net assets."}
]},
"4-4":{title:"Precedent Transaction Analysis",questions:[
{question:"Precedent transactions differ from trading comps because they include:",options:["Only public companies","Control premiums and synergy value","Lower valuations","Forward estimates only"],correct:1,explanation:"Precedents reflect negotiated prices including control premiums."},
{question:"The 'football field' chart shows:",options:["A single valuation number","Multiple valuation methodologies side by side","Stock price history","Revenue projections"],correct:1,explanation:"The football field visualizes valuation ranges from different approaches."},
{question:"A key limitation of precedent analysis is:",options:["Too many data points","Past deals may not reflect current market conditions","It always gives lower values","It requires GAAP data only"],correct:1,explanation:"Market conditions, interest rates, and deal dynamics change over time."},
{question:"Precedents typically give higher valuations than trading comps because:",options:["They use different accounting","They include control premiums","They exclude debt","They use forward metrics"],correct:1,explanation:"Acquirers pay premiums for control, which aren't in public market prices."}
]},
"4-5":{title:"WACC & Cost of Capital",questions:[
{question:"In CAPM, beta measures:",options:["Company size","Stock sensitivity to market movements","Dividend yield","Earnings growth"],correct:1,explanation:"Beta > 1 means more volatile than the market; < 1 means less."},
{question:"Interest on debt is tax-deductible, which creates a:",options:["Tax penalty","Tax shield","Higher WACC","Lower revenue"],correct:1,explanation:"Tax deductibility of interest reduces the effective cost of debt."},
{question:"WACC should use weights based on:",options:["Book values","Market values","Historical averages","Par values"],correct:1,explanation:"Market values reflect current economic reality, not accounting values."},
{question:"A 1-2% error in WACC can swing valuation by:",options:["1-2%","5-10%","20-30%","50%+"],correct:2,explanation:"Small WACC changes compound across all future cash flows."}
]},
"4-6":{title:"Terminal Value",questions:[
{question:"Terminal growth rate should not exceed:",options:["10%","Long-term GDP growth (2-3%)","The company's current growth","WACC"],correct:1,explanation:"No company can grow faster than the economy indefinitely."},
{question:"Terminal value typically represents what % of enterprise value?",options:["10-20%","30-40%","60-80%","90-100%"],correct:2,explanation:"60-80% — which is why it demands careful sensitivity analysis."},
{question:"A 1% change in terminal growth rate can change DCF output by:",options:["1-2%","5-10%","15-25%","50%+"],correct:2,explanation:"Terminal value is highly sensitive to growth rate assumptions."},
{question:"Best practice is to calculate terminal value using:",options:["Only perpetuity growth","Only exit multiple","Both methods and cross-check","Neither — use book value"],correct:2,explanation:"Comparing both methods reveals whether assumptions are internally consistent."}
]},
"4-7":{title:"Sum-of-the-Parts Valuation",questions:[
{question:"SOTP is most useful for:",options:["Single-product companies","Conglomerates with diverse business segments","Startups","Companies with one revenue stream"],correct:1,explanation:"SOTP values each distinct segment separately using appropriate methods."},
{question:"The conglomerate discount exists because:",options:["Conglomerates always perform poorly","Investors prefer pure-play exposure and management focus","Conglomerates have more debt","GAAP requires it"],correct:1,explanation:"Divided management attention, suboptimal capital allocation, and investor preference for pure plays."},
{question:"When the conglomerate discount is too large, activists may push for:",options:["More acquisitions","Spin-offs or breakups","Higher dividends","Management bonuses"],correct:1,explanation:"Separating businesses can 'unlock' value trapped by the conglomerate structure."},
{question:"In SOTP, after summing segment values you must:",options:["Add goodwill","Subtract net debt and add non-operating assets","Multiply by a premium","Divide by shares outstanding"],correct:1,explanation:"Enterprise value becomes equity value after adjusting for debt and non-operating items."}
]},
"4-8":{title:"Model Best Practices",questions:[
{question:"Blue font in models indicates:",options:["Formulas","Hard-coded inputs","Links to other sheets","Errors"],correct:1,explanation:"Blue = inputs is the universal convention in financial modeling."},
{question:"The '5-second rule' for models means:",options:["Build models in 5 seconds","Anyone should understand the structure within 5 seconds","Refresh data every 5 seconds","Save every 5 seconds"],correct:1,explanation:"Clear naming, consistent formatting, and logical flow enable quick comprehension."},
{question:"Why should you never change formulas mid-row?",options:["It's slower","It creates inconsistency and hidden errors","Excel doesn't allow it","It uses more memory"],correct:1,explanation:"One row, one formula ensures consistency and auditability."},
{question:"A messy model with the right answer is:",options:["Acceptable","Preferred over a clean model","Worse than a clean model with minor errors","The industry standard"],correct:2,explanation:"Clean models can be fixed; messy models get thrown out entirely."}
]},
// Module 5
"5-1":{title:"David Tepper",questions:[
{question:"Tepper's greatest trade was buying what in 2009?",options:["Gold","Tech stocks","Bank stocks during the financial crisis","Oil futures"],correct:2,explanation:"Tepper bought billions of bank stocks when others feared collapse, earning $7B."},
{question:"Tepper's fund is called:",options:["Bridgewater","Appaloosa Management","Citadel","Point72"],correct:1,explanation:"Founded Appaloosa Management in 1993."},
{question:"Tepper's core strategy involves:",options:["Index investing","Distressed debt and macro overlay","High-frequency trading","Venture capital"],correct:1,explanation:"Tepper combines distressed investing with macro awareness."},
{question:"Tepper's 2009 thesis was that:",options:["Banks would fail","The government won't let big banks fail","Interest rates would spike","The dollar would collapse"],correct:1,explanation:"He bet correctly that government backstop made bank stocks asymmetric bets."}
]},
"5-2":{title:"Stanley Druckenmiller",questions:[
{question:"Druckenmiller's record includes:",options:["10 years without a loss","20 years without a loss","30 years without a losing year","5 years without a loss"],correct:2,explanation:"30% annually from 1981-2010 with no losing year — extraordinary consistency."},
{question:"Breaking the Bank of England earned approximately:",options:["$100M","$500M","$1B in a day","$10B"],correct:2,explanation:"The British pound short earned ~$1B when the UK exited the ERM in 1992."},
{question:"Druckenmiller's approach to position sizing is:",options:["Equal weight all positions","Small, diversified bets","Concentrate heavily when conviction is high","Never exceed 1% per position"],correct:2,explanation:"'Put all your eggs in one basket and watch the basket.'"},
{question:"According to Druckenmiller, what matters most?",options:["Win rate","How much you make when right vs. lose when wrong","Number of trades","Diversification"],correct:1,explanation:"Sizing and asymmetry matter more than batting average."}
]},
"5-3":{title:"Ray Dalio",questions:[
{question:"Dalio's 'All Weather' portfolio is designed to:",options:["Maximize returns in bull markets","Perform across all economic environments","Beat the S&P 500 every year","Minimize taxes"],correct:1,explanation:"All Weather allocates by risk to perform in growth, recession, inflation, deflation."},
{question:"Risk Parity allocates by:",options:["Dollar amount","Risk contribution","Market cap","Sector weight"],correct:1,explanation:"Equal risk contribution from each asset class, not equal dollar amounts."},
{question:"Bridgewater is known for:",options:["Secrecy","Radical transparency — every meeting recorded","Only hiring MBAs","Short-term trading"],correct:1,explanation:"Dalio built a culture of radical transparency and idea meritocracy."},
{question:"At its peak, Bridgewater managed approximately:",options:["$10B","$50B","$150B+","$500B"],correct:2,explanation:"World's largest hedge fund, managing over $150B at peak."}
]},
"5-4":{title:"George Soros",questions:[
{question:"Soros's Theory of Reflexivity states that:",options:["Markets perfectly reflect reality","Markets shape reality, creating boom-bust cycles","Prices are always rational","Fundamentals don't matter"],correct:1,explanation:"Markets don't just reflect reality — they influence it through feedback loops."},
{question:"Soros's most famous trade involved:",options:["Buying Apple stock","Shorting the British pound","Buying gold","Shorting the US dollar"],correct:1,explanation:"The 1992 pound short earned $1B+ and 'broke the Bank of England.'"},
{question:"The Quantum Fund averaged annual returns of:",options:["10%+","20%+","30%+","50%+"],correct:2,explanation:"30%+ annually from 1970-2000, turning $12M into $25B."},
{question:"According to Soros, the key to profitable speculation is:",options:["Following the crowd","Identifying when biases become unsustainable","Buying and holding forever","Technical analysis only"],correct:1,explanation:"Markets are always biased; profits come from recognizing unsustainable extremes."}
]},
"5-5":{title:"Jim Simons",questions:[
{question:"The Medallion Fund's average annual return before fees was approximately:",options:["20%","35%","50%","66%"],correct:3,explanation:"66% before fees — the greatest track record in investing history."},
{question:"Renaissance Technologies hires primarily:",options:["MBAs and CFAs","Mathematicians and physicists","Former traders","Economics professors"],correct:1,explanation:"Simons famously hires math/physics PhDs, never traditional finance people."},
{question:"Simons's approach relies on:",options:["Fundamental analysis","Technical chart reading","Statistical pattern recognition","Insider information"],correct:2,explanation:"Mathematical models find non-obvious statistical patterns in market data."},
{question:"$1 invested in Medallion in 1988 would be worth approximately by 2018:",options:["$100","$1,000","$5,000","$20,000+"],correct:3,explanation:"Compounded at 66% annually, $1 became over $20,000."}
]},
"5-6":{title:"Seth Klarman",questions:[
{question:"Klarman's core principle is:",options:["Growth at any price","Margin of safety","Momentum trading","Index replication"],correct:1,explanation:"Only invest when price is significantly below intrinsic value."},
{question:"Klarman often holds what percentage in cash?",options:["0-5%","10-20%","30-50%","80-90%"],correct:2,explanation:"Baupost frequently holds 30-50% cash waiting for opportunities."},
{question:"Klarman's book 'Margin of Safety' sells for:",options:["$20","$100","$500","$1,000+"],correct:3,explanation:"Out of print and sells for $1,000+ — one of the rarest investing books."},
{question:"Klarman profits primarily from:",options:["High-frequency trading","Others' emotional extremes","Leveraged positions","Commodity speculation"],correct:1,explanation:"Patient, disciplined buying when others panic-sell."}
]},
"5-7":{title:"Bill Ackman",questions:[
{question:"Ackman's COVID hedge turned $27M into:",options:["$100M","$500M","$1B","$2.6B"],correct:3,explanation:"A 100x return in weeks — one of the most spectacular hedges ever."},
{question:"Ackman's typical portfolio has:",options:["100+ positions","50-75 positions","20-30 positions","8-12 positions"],correct:3,explanation:"Concentrated activist approach with 8-12 significant positions."},
{question:"Ackman's Herbalife short resulted in:",options:["A $1B profit","A $1B loss","Breaking even","A $5B profit"],correct:1,explanation:"The public battle with Carl Icahn ended in a ~$1B loss."},
{question:"Ackman's strategy is best described as:",options:["Passive indexing","Concentrated activist investing","Quantitative trading","Macro speculation"],correct:1,explanation:"Large stakes, board seats, pushing for management and strategic changes."}
]},
"5-8":{title:"Paul Tudor Jones",questions:[
{question:"Jones is famous for predicting and profiting from the:",options:["2000 dot-com crash","1987 Black Monday crash","2008 financial crisis","1997 Asian crisis"],correct:1,explanation:"Positioned short before Black Monday, up 62% for the month, 200% for the year."},
{question:"Jones's primary philosophy is:",options:["Maximum offense","Play great defense, not great offense","All-in on every trade","Buy and hold forever"],correct:1,explanation:"Risk-first approach: defense and capital preservation above all."},
{question:"Jones uses what as a key risk management tool?",options:["VaR models","200-day moving average","Fibonacci retracements","Bollinger Bands"],correct:1,explanation:"The 200-day MA is his primary tool for managing risk."},
{question:"Jones has survived every crisis for 40+ years because of:",options:["Luck","Risk management obsession","Government connections","High leverage"],correct:1,explanation:"Consistent risk management discipline across decades of market crises."}
]},
// Module 6
"6-1":{title:"Long-Term Capital Management",questions:[
{question:"LTCM operated at what leverage?",options:["5x","10x","25-30x","50x"],correct:2,explanation:"25-30x leverage meant a tiny decline could wipe out equity."},
{question:"LTCM's strategy was:",options:["Momentum trading","Convergence arbitrage on similar bonds","Short selling tech stocks","Currency speculation"],correct:1,explanation:"Tiny spreads on similar bonds, amplified by massive leverage."},
{question:"What triggered LTCM's collapse?",options:["US recession","Russia's default causing flight to quality","Tech bubble burst","Interest rate hike"],correct:1,explanation:"Russia's 1998 default caused correlations to spike and all trades to go wrong."},
{question:"The key lesson from LTCM is:",options:["Nobel laureates always succeed","In a crisis, all correlations go to 1","Leverage is always safe with models","Bonds never lose value"],correct:1,explanation:"Diversification fails when you need it most — in a crisis."}
]},
"6-2":{title:"Amaranth Advisors",questions:[
{question:"Amaranth lost $6B trading:",options:["Stocks","Bonds","Natural gas","Currencies"],correct:2,explanation:"Massive concentrated natural gas bets destroyed the fund."},
{question:"The key risk at Amaranth was:",options:["Too many positions","One trader controlling positions too large to exit","Low leverage","Poor technology"],correct:1,explanation:"Brian Hunter's positions dominated NYMEX — too big to exit without crashing prices."},
{question:"Other traders worsened Amaranth's losses by:",options:["Refusing to trade with them","Front-running their forced liquidation","Reporting them to regulators","Copying their positions"],correct:1,explanation:"Knowing Amaranth had to sell, traders positioned to profit from the forced selling."},
{question:"Amaranth's collapse teaches that position size must be evaluated relative to:",options:["Fund size only","Market liquidity","Revenue","Competitor positions"],correct:1,explanation:"Positions must be small enough relative to market volume to exit without moving prices."}
]},
"6-3":{title:"Bear Stearns Hedge Funds",questions:[
{question:"Bear Stearns funds invested heavily in:",options:["Tech stocks","CDOs backed by subprime mortgages","Government bonds","Gold"],correct:1,explanation:"Leveraged investments in supposedly safe mortgage-backed securities."},
{question:"The funds relied on rating agencies that gave subprime CDOs ratings of:",options:["B","BB","A","AAA"],correct:3,explanation:"Rating agencies gave AAA ratings to tranches that proved worthless."},
{question:"The key lesson is:",options:["Rating agencies are always right","Never outsource risk assessment","Government bonds are risky","Leverage is always bad"],correct:1,explanation:"AAA doesn't mean risk-free — independent analysis is essential."},
{question:"Bear Stearns funds collapsed in:",options:["2005","June 2007","September 2008","2010"],correct:1,explanation:"June/July 2007 — the first major subprime casualties, before the broader crisis."}
]},
"6-4":{title:"The Madoff Ponzi Scheme",questions:[
{question:"Madoff's scheme lasted approximately:",options:["2 years","5 years","10 years","17+ years"],correct:3,explanation:"The fraud ran for over 17 years before the 2008 collapse exposed it."},
{question:"Madoff's claimed strategy was:",options:["Day trading","Split-strike conversion","Long-short equity","Global macro"],correct:1,explanation:"He claimed a split-strike conversion strategy producing steady 10-12% returns."},
{question:"A critical red flag was:",options:["High returns","Self-custodied assets with no independent verification","Large number of employees","SEC registration"],correct:1,explanation:"Independent custody is non-negotiable — self-custody enables fraud."},
{question:"Who warned the SEC about Madoff repeatedly?",options:["Warren Buffett","Jim Cramer","Harry Markopolos","Ben Bernanke"],correct:2,explanation:"Markopolos mathematically proved the returns were impossible, starting in 2000."}
]},
"6-5":{title:"Archegos Capital",questions:[
{question:"Archegos hid its positions using:",options:["Offshore accounts","Total return swaps","Fake trade confirmations","Shell companies"],correct:1,explanation:"Swaps allowed Archegos to build huge positions without disclosure."},
{question:"Archegos managed approximately what in capital?",options:["$500M","$5B","$20B","$50B"],correct:1,explanation:"~$5B capital leveraged 5-8x into $30B+ of exposure."},
{question:"Which banks suffered the largest losses?",options:["Goldman Sachs and Morgan Stanley","Credit Suisse and Nomura","JPMorgan and Bank of America","Citigroup and Wells Fargo"],correct:1,explanation:"Credit Suisse and Nomura hesitated to liquidate, suffering $10B+ combined losses."},
{question:"The banks that survived acted:",options:["Slowly and cautiously","Fastest to liquidate positions","By calling regulators first","By buying more positions"],correct:1,explanation:"Goldman and Morgan Stanley acted quickly to dump positions; those who hesitated lost billions."}
]},
"6-6":{title:"Melvin Capital",questions:[
{question:"GameStop's short interest was unusual because it exceeded:",options:["10% of float","50% of float","100% of float","The company's market cap"],correct:2,explanation:"Over 100% of float was shorted — creating extreme squeeze potential."},
{question:"GME went from approximately $20 to what peak?",options:["$50","$100","$250","$483"],correct:3,explanation:"$20 to $483 in roughly two weeks during the January 2021 squeeze."},
{question:"Melvin Capital lost what percentage in January 2021?",options:["10%","25%","53%","75%"],correct:2,explanation:"53% loss in a single month, requiring a $2.75B rescue from Citadel and Point72."},
{question:"Short selling has what maximum loss potential?",options:["100%","200%","500%","Unlimited"],correct:3,explanation:"A stock can rise infinitely, making short losses theoretically unlimited."}
]},
"6-7":{title:"Tiger Fund",questions:[
{question:"Julian Robertson closed Tiger Management in:",options:["1995","March 2000","September 2008","2015"],correct:1,explanation:"Closed March 2000 — weeks before the NASDAQ peaked and proved him right."},
{question:"Tiger's fatal mistake was:",options:["Using too much leverage","Being right on thesis but wrong on timing","Investing in fraud","Ignoring fundamentals"],correct:1,explanation:"Shorting overvalued tech was correct, but the market stayed irrational longer."},
{question:"The quote 'the market can remain irrational longer than you can remain solvent' relates to:",options:["Value investing","Short selling timing risk","Bond investing","Index investing"],correct:1,explanation:"Being fundamentally right doesn't matter if you're forced to liquidate before the thesis plays out."},
{question:"At its peak, Tiger managed approximately:",options:["$1B","$5B","$22B","$100B"],correct:2,explanation:"Tiger peaked at $22B before dot-com losses and redemptions."}
]},
"6-8":{title:"Lessons from Failures",questions:[
{question:"The 'six deadly sins' of hedge fund failures include all EXCEPT:",options:["Excessive leverage","Concentration","Diversification","Fraud"],correct:2,explanation:"Diversification prevents blowups. The sins are leverage, concentration, liquidity mismatch, model over-reliance, fraud, and hubris."},
{question:"A prudent position size limit is typically:",options:["No position > 50% NAV","No position > 25% NAV","No position > 10% NAV","No limits needed"],correct:2,explanation:"Most risk frameworks cap single positions at 10% of net asset value."},
{question:"Independent risk management should have:",options:["Advisory role only","Cut authority to reduce positions","No access to positions","Quarterly review only"],correct:1,explanation:"Risk managers need authority to cut positions, not just advise."},
{question:"The common thread among all failed funds is:",options:["Bad stock picks","Belief they were too smart to fail","Small fund size","Conservative strategies"],correct:1,explanation:"Hubris — every failed manager believed their edge made them immune to disaster."}
]},
// Module 7
"7-1":{title:"Fundamental Analysis Framework",questions:[
{question:"Top-down analysis starts with:",options:["Individual company analysis","Macroeconomic conditions","Technical charts","Insider buying"],correct:1,explanation:"Top-down: Macro → Sector → Company."},
{question:"Bottom-up analysis focuses first on:",options:["GDP growth","Interest rates","Individual company quality and valuation","Sector rotation"],correct:2,explanation:"Bottom-up evaluates company fundamentals regardless of macro environment."},
{question:"The five-step stock analysis process starts with:",options:["Building a model","Reading the 10-K","Screening for candidates","Assessing risk/reward"],correct:2,explanation:"Screen → Read 10-K → Build model → Value → Assess risk/reward."},
{question:"The best investors combine:",options:["Only top-down","Only bottom-up","Both top-down and bottom-up","Neither — they use technicals only"],correct:2,explanation:"Macro themes identify tailwinds; bottom-up finds the best companies riding them."}
]},
"7-2":{title:"Competitive Advantage & Moats",questions:[
{question:"Network effects mean:",options:["The company has good internet","More users make the product more valuable","The company networks at conferences","Revenue grows linearly"],correct:1,explanation:"Each new user adds value for all existing users (Visa, Meta, etc.)."},
{question:"Without a moat, excess returns are:",options:["Guaranteed forever","Competed away over time","Increased by competition","Regulated by the SEC"],correct:1,explanation:"Competition erodes above-average returns unless a sustainable advantage exists."},
{question:"High ROIC for 10+ years suggests:",options:["Lucky management","A durable competitive advantage","Accounting manipulation","Unsustainable growth"],correct:1,explanation:"Sustained high returns on capital are the financial signature of a moat."},
{question:"Switching costs create a moat because:",options:["Products are cheaper","Customers face high costs to change providers","The company switches strategies","Competitors can't switch industries"],correct:1,explanation:"High switching costs lock in customers (Bloomberg terminals, Salesforce CRM)."}
]},
"7-3":{title:"Technical Analysis Basics",questions:[
{question:"RSI above 70 indicates:",options:["Oversold conditions","Overbought conditions","Neutral conditions","A buy signal"],correct:1,explanation:"RSI > 70 suggests the stock may be overbought and due for a pullback."},
{question:"The 200-day moving average is significant because:",options:["It's required by regulators","It's the most widely watched long-term trend indicator","It predicts earnings","It calculates dividends"],correct:1,explanation:"The 200-day MA is the most followed indicator for determining long-term trend."},
{question:"Volume that confirms a price move suggests:",options:["The move is unreliable","Strong conviction behind the move","A reversal is coming","Low liquidity"],correct:1,explanation:"High volume on a breakout confirms real participation behind the price move."},
{question:"The best approach combines:",options:["Only fundamentals","Only technicals","Fundamentals for WHAT, technicals for WHEN","Random selection"],correct:2,explanation:"Use fundamentals to pick stocks, technicals to time entries and exits."}
]},
"7-4":{title:"Catalysts & Event-Driven Investing",questions:[
{question:"Without a catalyst, a cheap stock can:",options:["Only go up","Stay cheap indefinitely","Never be profitable","Always recover quickly"],correct:1,explanation:"Value traps are stocks that are cheap for a reason with no catalyst to change."},
{question:"Known catalysts are:",options:["Not priced in at all","Partially priced in","Fully priced in","Irrelevant to pricing"],correct:1,explanation:"The market partially anticipates known catalysts; unknown ones create bigger moves."},
{question:"The event-driven formula is:",options:["Growth plus momentum","Cheap plus catalyst","High volume plus breakout","Dividend plus buyback"],correct:1,explanation:"Undervaluation combined with an identifiable catalyst to unlock value."},
{question:"Which is NOT a typical catalyst?",options:["Earnings surprise","Management change","General market movement","Spin-off announcement"],correct:2,explanation:"Catalysts are company-specific events, not broad market movements."}
]},
"7-5":{title:"Short Selling",questions:[
{question:"Maximum gain on a short sale is:",options:["Unlimited","200%","100% (stock goes to zero)","50%"],correct:2,explanation:"Best case: stock goes to $0, you keep 100% of proceeds. Losses are unlimited."},
{question:"Short sellers must first:",options:["Buy the stock","Borrow shares from a broker","Get SEC approval","Notify the company"],correct:1,explanation:"You borrow shares, sell them, and hope to buy back cheaper."},
{question:"Prudent short position sizing is:",options:["10-15% of portfolio","2-5% of portfolio","25%+ of portfolio","Equal to long positions"],correct:1,explanation:"Given unlimited loss potential, shorts should be kept small (2-5%)."},
{question:"A short squeeze occurs when:",options:["Short sellers profit","Rising prices force short sellers to buy back, pushing prices higher","A company reduces its float","Trading volume decreases"],correct:1,explanation:"Forced buying by squeezed shorts creates a self-reinforcing upward spiral."}
]},
"7-6":{title:"Building an Investment Thesis",questions:[
{question:"If you can't explain your thesis in 30 seconds, you:",options:["Need more data","Don't understand it well enough","Should use more jargon","Are being too simple"],correct:1,explanation:"Clarity of thesis reflects depth of understanding."},
{question:"A complete thesis must include:",options:["Only the bull case","Only valuation","Opportunity, catalyst, valuation, risks, and timeline","Stock price history"],correct:2,explanation:"All five components create a rigorous, testable investment thesis."},
{question:"The investment one-pager should contain:",options:["50+ pages of analysis","Thesis, key metrics, catalysts, risks, and sizing","Only financial statements","Management bios"],correct:1,explanation:"Concise summary with actionable information for decision-making."},
{question:"The 'variant perception' in a thesis is:",options:["Agreeing with consensus","What the market misunderstands about the company","A technical indicator","A risk metric"],correct:1,explanation:"Your edge comes from seeing something the market is missing."}
]},
"7-7":{title:"Due Diligence Process",questions:[
{question:"Edge comes primarily from:",options:["Reading 10-Ks","Primary research like customer interviews","Sell-side research","News articles"],correct:1,explanation:"Talking to customers, competitors, and industry experts provides unique insights."},
{question:"A thorough DD process includes reading the last:",options:["1 earnings call","3 years of 10-Ks","1 annual report","Quarterly press release only"],correct:1,explanation:"Last 3 years of 10-Ks plus 8 earnings call transcripts is standard."},
{question:"Channel checks involve:",options:["Checking TV channels","Visiting stores and using products firsthand","Monitoring social media only","Reading analyst reports"],correct:1,explanation:"Physical channel checks provide ground-level insight into business performance."},
{question:"Expert network calls help investors:",options:["Get insider information","Talk to industry specialists for context and insight","Trade faster","Avoid reading filings"],correct:1,explanation:"Expert networks connect investors with industry professionals for legitimate insights."}
]},
"7-8":{title:"Behavioral Finance & Biases",questions:[
{question:"Confirmation bias causes investors to:",options:["Seek disconfirming evidence","Seek information that supports existing beliefs","Sell winners too early","Buy only index funds"],correct:1,explanation:"We naturally gravitate toward evidence that confirms what we already believe."},
{question:"Loss aversion means:",options:["Investors never take losses","The pain of loss exceeds the pleasure of an equal gain","Investors love risk","Losses are tax-deductible"],correct:1,explanation:"Losing $100 feels roughly 2x worse than gaining $100 feels good."},
{question:"The best defense against biases is:",options:["Ignoring them","Investment journals, checklists, and seeking disconfirming evidence","Trading more frequently","Following the crowd"],correct:1,explanation:"Systematic debiasing processes counteract natural psychological tendencies."},
{question:"Your biggest edge as an investor is:",options:["Better data","Faster computers","Emotional discipline","More leverage"],correct:2,explanation:"Buying in panic, selling in euphoria, and sticking to process when painful."}
]},
// Module 8
"8-1":{title:"Position Sizing",questions:[
{question:"Core holdings should be sized at:",options:["1-2% of portfolio","5-10% of portfolio","25%+ of portfolio","50% of portfolio"],correct:1,explanation:"Core high-conviction positions: 5-10%, with 15% maximum."},
{question:"The Kelly Criterion calculates:",options:["Expected return","Optimal bet size based on edge and odds","Portfolio beta","Sharpe ratio"],correct:1,explanation:"Kelly % = Edge / Odds — the mathematically optimal position size."},
{question:"'Position sizing IS the strategy' means:",options:["Only size matters, not stock selection","How much you bet matters more than what you buy","All positions should be equal","Bigger is always better"],correct:1,explanation:"Great stock picks with wrong sizing still fail; right sizing with good picks wins."},
{question:"Speculative positions should be limited to:",options:["1-3% of portfolio","10-15% of portfolio","25% of portfolio","No limit"],correct:0,explanation:"Speculative and short positions: 1-3% maximum to limit risk of ruin."}
]},
"8-2":{title:"Risk Metrics",questions:[
{question:"A Sharpe ratio above 2.0 is considered:",options:["Poor","Average","Good","Excellent"],correct:3,explanation:"Sharpe > 1.0 is good, > 2.0 is excellent risk-adjusted performance."},
{question:"A 50% drawdown requires what gain to recover?",options:["50%","75%","100%","150%"],correct:2,explanation:"From $100 to $50 needs 100% gain ($50 back to $100)."},
{question:"Beta of 1.2 means the stock is:",options:["20% less volatile than the market","Exactly as volatile as the market","20% more volatile than the market","Uncorrelated with the market"],correct:2,explanation:"Beta > 1 means amplified market moves; 1.2 = 20% more volatile."},
{question:"Positive alpha indicates:",options:["High risk","Returns above what beta predicts — evidence of skill","Market outperformance due to leverage","Negative correlation"],correct:1,explanation:"Alpha is the excess return not explained by market exposure."}
]},
"8-3":{title:"Hedging Strategies",questions:[
{question:"A pairs trade involves:",options:["Buying two correlated stocks","Going long undervalued and short overvalued peer","Buying put and call on same stock","Only buying options"],correct:1,explanation:"Pairs trades profit from relative value convergence while hedging market risk."},
{question:"Net exposure equals:",options:["Gross long + gross short","Gross long - gross short","Total portfolio value","Number of positions"],correct:1,explanation:"Net Long = Gross Long - Gross Short. Measures directional market bet."},
{question:"The best hedge is:",options:["Buying puts on everything","A well-constructed portfolio","Holding 100% cash","Short selling the index"],correct:1,explanation:"Proper diversification across risk factors is the first line of defense."},
{question:"A collar strategy combines:",options:["Two calls","Two puts","Buying a put and selling a call","Buying shares and bonds"],correct:2,explanation:"Buy put (downside protection) + sell call (fund the put) = defined risk range."}
]},
"8-4":{title:"Portfolio Construction",questions:[
{question:"Diversification should be across:",options:["Just number of stocks","Risk factors, not just names","Only sectors","Only geographies"],correct:1,explanation:"Owning 20 correlated stocks isn't diversification. Different risk factors matter."},
{question:"A typical hedge fund holds what percentage in shorts?",options:["0%","5-10%","20-40%","80-100%"],correct:2,explanation:"Short book of 20-40% provides both alpha generation and hedging."},
{question:"If you can't explain why every position is in your portfolio, it's:",options:["Well-diversified","A random collection, not a strategy","A sign of sophistication","Normal for hedge funds"],correct:1,explanation:"Every position should have a clear thesis and role in the portfolio."},
{question:"Portfolio cash allocation typically ranges from:",options:["0% always","5-15%","30-50%","70-90%"],correct:1,explanation:"5-15% cash provides flexibility for opportunities and risk management."}
]},
"8-5":{title:"Factor Investing",questions:[
{question:"The value factor means:",options:["All stocks have value","Cheap stocks tend to outperform over time","Expensive stocks always win","Value is irrelevant"],correct:1,explanation:"Decades of evidence show cheap stocks outperform on average over long periods."},
{question:"Momentum reverses most sharply at:",options:["Random times","Market turning points","Year-end","Earnings season"],correct:1,explanation:"Momentum strategies suffer during sharp market reversals."},
{question:"True alpha is returns that are:",options:["Above zero","Above the benchmark","Unexplained by any known factor","Due to leverage"],correct:2,explanation:"Many 'alpha' claims are actually factor exposure in disguise."},
{question:"Quality factor stocks have:",options:["High debt and low profitability","High profitability and low debt","High volatility","Small market cap"],correct:1,explanation:"Quality = high profitability, stable earnings, low leverage."}
]},
"8-6":{title:"Drawdown Management",questions:[
{question:"At a 10-15% drawdown, you should:",options:["Double down","Take no action","Significant risk reduction and raise cash","Close the fund"],correct:2,explanation:"10-15% requires meaningful risk reduction to prevent further damage."},
{question:"A 75% loss requires what gain to recover?",options:["75%","100%","200%","300%"],correct:3,explanation:"From $100 to $25 needs 300% gain ($25 × 4 = $100)."},
{question:"The most dangerous aspect of large drawdowns is:",options:["Tax implications","Mathematical difficulty of recovery AND investor redemptions","Regulatory scrutiny","Media coverage"],correct:1,explanation:"Both the math and investor behavior make large drawdowns potentially career-ending."},
{question:"A 20%+ drawdown requires:",options:["Business as usual","Minor adjustments","Dramatic risk reduction and investor communication","Increasing leverage to recover faster"],correct:2,explanation:"Major drawdowns demand capital preservation, deep review, and transparent communication."}
]},
"8-7":{title:"Running Your Own Strategy",questions:[
{question:"Before trading real money, you should paper trade for:",options:["1 week","1 month","6+ months","No paper trading needed"],correct:2,explanation:"6+ months of paper trading proves your process before risking real capital."},
{question:"'Process over outcome' means:",options:["Only results matter","Good process generates consistent long-term returns regardless of short-term results","Process is irrelevant","Outcomes drive process changes"],correct:1,explanation:"A good process can produce bad short-term results, but only good process generates consistency."},
{question:"Your investment edge should be:",options:["The same as everyone else's","Clearly defined and differentiated","Based solely on luck","Copied from famous investors"],correct:1,explanation:"You need a clearly defined, differentiated edge — what do you do differently?"},
{question:"A written investment policy should include all EXCEPT:",options:["Investable universe","Position sizing rules","Guaranteed returns","Risk management rules"],correct:2,explanation:"No honest investment policy guarantees returns — that's a red flag."}
]}
};
