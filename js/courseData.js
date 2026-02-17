/* ============================================
   WALL STREET ACADEMY - Course Data (Modules 1-4)
   ============================================ */

window.COURSE_DATA = {
    modules: [
        // ====== MODULE 1: Financial Accounting Foundations ======
        {
            id: 1,
            title: 'Financial Accounting Foundations',
            description: 'Master the core financial statements, accounting principles, and how to read financial reports like a professional analyst.',
            chapters: [
                {
                    id: 1,
                    title: 'The Income Statement',
                    subtitle: 'Revenue, expenses, and the bottom line',
                    videoId: 'hrSUq4wcd0g',
                    videoTitle: 'Income Statement Explained',
                    content: `
                        <h2>Understanding the Income Statement</h2>
                        <p>The income statement, also called the profit and loss statement (P&L), shows a company's revenues, expenses, and profits over a specific period. It answers the fundamental question: <strong>Is this company making money?</strong></p>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>Revenue - Expenses = Net Income. This simple equation drives everything on the income statement.</p>
                        </div>

                        <h3>Key Line Items</h3>
                        <ul>
                            <li><strong>Revenue (Top Line):</strong> Total sales of goods or services before any deductions.</li>
                            <li><strong>Cost of Goods Sold (COGS):</strong> Direct costs of producing the goods sold — raw materials, direct labor, manufacturing overhead.</li>
                            <li><strong>Gross Profit:</strong> Revenue minus COGS. Shows how efficiently a company produces its goods.</li>
                            <li><strong>Operating Expenses (OpEx):</strong> SG&A, R&D, depreciation — costs of running the business beyond production.</li>
                            <li><strong>Operating Income (EBIT):</strong> Gross profit minus OpEx. The profit from core business operations.</li>
                            <li><strong>Net Income (Bottom Line):</strong> What's left after interest, taxes, and all other items.</li>
                        </ul>

                        <div class="example-box">
                            <h4>Real-World Example</h4>
                            <p>Apple's FY2023 income statement: $383B revenue, $169B COGS, $214B gross profit (55.8% margin), $114B net income. That gross margin tells you Apple has enormous pricing power.</p>
                        </div>

                        <h3>Margins Matter</h3>
                        <p>Hedge fund analysts obsess over margins because they reveal competitive advantages:</p>
                        <div class="formula">Gross Margin = Gross Profit / Revenue × 100</div>
                        <div class="formula">Operating Margin = EBIT / Revenue × 100</div>
                        <div class="formula">Net Margin = Net Income / Revenue × 100</div>

                        <p>Expanding margins typically signal improving business quality. Compressing margins are a red flag that often precedes stock declines.</p>
                    `
                },
                {
                    id: 2,
                    title: 'The Balance Sheet',
                    subtitle: 'Assets, liabilities, and shareholders equity',
                    videoId: 'hhqiGQbBGSY',
                    videoTitle: 'Balance Sheet Explained',
                    content: `
                        <h2>Reading the Balance Sheet</h2>
                        <p>The balance sheet is a snapshot of a company's financial position at a single point in time. It follows the fundamental accounting equation:</p>

                        <div class="formula">Assets = Liabilities + Shareholders' Equity</div>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>The balance sheet must always balance. Every transaction affects at least two line items to maintain this equation.</p>
                        </div>

                        <h3>Assets</h3>
                        <p>What the company owns, ordered by liquidity (how quickly they convert to cash):</p>
                        <ul>
                            <li><strong>Current Assets:</strong> Cash, accounts receivable, inventory — converted to cash within one year.</li>
                            <li><strong>Non-Current Assets:</strong> Property, plant & equipment (PP&E), intangible assets, goodwill — long-term holdings.</li>
                        </ul>

                        <h3>Liabilities</h3>
                        <p>What the company owes:</p>
                        <ul>
                            <li><strong>Current Liabilities:</strong> Accounts payable, short-term debt, accrued expenses — due within one year.</li>
                            <li><strong>Long-Term Liabilities:</strong> Long-term debt, pension obligations, deferred tax liabilities.</li>
                        </ul>

                        <h3>Shareholders' Equity</h3>
                        <p>The residual interest — what shareholders would theoretically receive if all assets were sold and liabilities paid:</p>
                        <ul>
                            <li><strong>Common Stock:</strong> Par value of shares issued.</li>
                            <li><strong>Retained Earnings:</strong> Accumulated profits not distributed as dividends.</li>
                            <li><strong>Additional Paid-In Capital:</strong> Amount paid above par value.</li>
                        </ul>

                        <div class="warning-box">
                            <h4>Watch Out</h4>
                            <p>Book value (equity) often diverges significantly from market value. Tech companies with valuable IP may have low book values. Conversely, companies with impaired goodwill may overstate book value.</p>
                        </div>
                    `
                },
                {
                    id: 3,
                    title: 'Cash Flow Statement',
                    subtitle: 'Following the money trail',
                    videoId: 'oL_VNv_KHTY',
                    videoTitle: 'Cash Flow Statement Explained',
                    content: `
                        <h2>The Cash Flow Statement</h2>
                        <p>While the income statement can be manipulated through accounting choices, cash flow is much harder to fake. As the saying goes: <strong>"Revenue is vanity, profit is sanity, but cash is king."</strong></p>

                        <h3>Three Sections</h3>

                        <h3>1. Cash from Operations (CFO)</h3>
                        <p>Cash generated from the core business. Starts with net income and adjusts for non-cash items:</p>
                        <ul>
                            <li>Add back depreciation & amortization (non-cash expenses)</li>
                            <li>Adjust for changes in working capital (AR, inventory, AP)</li>
                            <li>Add back stock-based compensation</li>
                        </ul>

                        <h3>2. Cash from Investing (CFI)</h3>
                        <p>Cash spent on or received from long-term assets:</p>
                        <ul>
                            <li>Capital expenditures (CapEx) — buying PP&E</li>
                            <li>Acquisitions of other companies</li>
                            <li>Purchases/sales of investments</li>
                        </ul>

                        <h3>3. Cash from Financing (CFF)</h3>
                        <p>Cash flows between the company and its investors/creditors:</p>
                        <ul>
                            <li>Issuing or repaying debt</li>
                            <li>Issuing or buying back stock</li>
                            <li>Paying dividends</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Key Concept: Free Cash Flow</h4>
                            <p>FCF = Cash from Operations - Capital Expenditures. This is the cash available to pay dividends, buy back shares, reduce debt, or make acquisitions. It's the single most important number for valuation.</p>
                        </div>

                        <div class="formula">Free Cash Flow = CFO - CapEx</div>
                    `
                },
                {
                    id: 4,
                    title: 'GAAP vs. Non-GAAP',
                    subtitle: 'Understanding accounting standards and adjustments',
                    videoId: 'Q4JGKN7sFbU',
                    videoTitle: 'GAAP Accounting Explained',
                    content: `
                        <h2>GAAP vs. Non-GAAP Accounting</h2>
                        <p>GAAP (Generally Accepted Accounting Principles) are the standard accounting rules in the United States. However, many companies also report "adjusted" or non-GAAP numbers. Understanding the difference is critical.</p>

                        <h3>GAAP Principles</h3>
                        <ul>
                            <li><strong>Revenue Recognition:</strong> Revenue is recorded when earned and realizable, not when cash is received.</li>
                            <li><strong>Matching Principle:</strong> Expenses are recorded in the same period as the revenues they help generate.</li>
                            <li><strong>Conservatism:</strong> When in doubt, accountants should choose the option that understates assets/income.</li>
                            <li><strong>Consistency:</strong> Companies should use the same accounting methods period over period.</li>
                        </ul>

                        <h3>Common Non-GAAP Adjustments</h3>
                        <ul>
                            <li><strong>Stock-Based Compensation (SBC):</strong> Companies add back SBC, arguing it's non-cash. But it dilutes shareholders.</li>
                            <li><strong>Restructuring Charges:</strong> "One-time" costs that somehow recur every year.</li>
                            <li><strong>Amortization of Intangibles:</strong> Often excluded for acquired companies.</li>
                            <li><strong>Adjusted EBITDA:</strong> The kitchen-sink metric that strips out everything unfavorable.</li>
                        </ul>

                        <div class="warning-box">
                            <h4>Red Flag</h4>
                            <p>When the gap between GAAP and non-GAAP earnings is widening over time, that's a warning sign. The company may be hiding deteriorating fundamentals behind "adjustments."</p>
                        </div>

                        <div class="example-box">
                            <h4>Example</h4>
                            <p>WeWork famously reported "Community Adjusted EBITDA" which excluded not just interest, taxes, depreciation, and amortization, but also building costs — the company's largest expense. This made a deeply unprofitable business appear healthy.</p>
                        </div>
                    `
                },
                {
                    id: 5,
                    title: 'Revenue Recognition & Accruals',
                    subtitle: 'When and how companies record revenue',
                    videoId: 'XJnOUFW4c8E',
                    videoTitle: 'Revenue Recognition Explained',
                    content: `
                        <h2>Revenue Recognition</h2>
                        <p>Revenue recognition is one of the most important — and most abused — areas of accounting. ASC 606 provides the current framework.</p>

                        <h3>The Five-Step Model (ASC 606)</h3>
                        <ol>
                            <li>Identify the contract with the customer</li>
                            <li>Identify the performance obligations</li>
                            <li>Determine the transaction price</li>
                            <li>Allocate the price to performance obligations</li>
                            <li>Recognize revenue when obligations are satisfied</li>
                        </ol>

                        <h3>Accrual Accounting</h3>
                        <p>Under accrual accounting, transactions are recorded when they occur, not when cash changes hands:</p>
                        <ul>
                            <li><strong>Accounts Receivable:</strong> Revenue recorded but cash not yet received.</li>
                            <li><strong>Deferred Revenue:</strong> Cash received but revenue not yet earned (e.g., annual subscriptions).</li>
                            <li><strong>Accrued Expenses:</strong> Expenses incurred but not yet paid.</li>
                            <li><strong>Prepaid Expenses:</strong> Cash paid for expenses not yet incurred.</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>Rising accounts receivable growing faster than revenue is a classic red flag. It may mean the company is stuffing the channel or recognizing revenue prematurely.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Fraud Alert</h4>
                            <p>Enron used special purpose entities and mark-to-market accounting to recognize future revenue immediately. WorldCom capitalized operating expenses to inflate profits. Both are textbook examples of revenue manipulation.</p>
                        </div>
                    `
                },
                {
                    id: 6,
                    title: 'Depreciation & Amortization',
                    subtitle: 'Spreading costs over time',
                    videoId: 'mCD3yRBswPg',
                    videoTitle: 'Depreciation and Amortization',
                    content: `
                        <h2>Depreciation & Amortization</h2>
                        <p>D&A spreads the cost of long-lived assets over their useful lives. It's a non-cash expense that reduces reported income but doesn't affect cash flow.</p>

                        <h3>Depreciation Methods</h3>
                        <table>
                            <tr><th>Method</th><th>Description</th><th>Use Case</th></tr>
                            <tr><td>Straight-Line</td><td>Equal expense each year</td><td>Most common; used for buildings, equipment</td></tr>
                            <tr><td>Double Declining</td><td>Accelerated; higher expense early</td><td>Assets that lose value quickly (vehicles, tech)</td></tr>
                            <tr><td>Units of Production</td><td>Based on actual usage</td><td>Manufacturing equipment, natural resources</td></tr>
                        </table>

                        <div class="formula">Straight-Line Depreciation = (Cost - Salvage Value) / Useful Life</div>

                        <h3>Amortization</h3>
                        <p>Same concept as depreciation but for intangible assets:</p>
                        <ul>
                            <li><strong>Patents:</strong> Amortized over the patent's legal life</li>
                            <li><strong>Software:</strong> Typically 3-5 years</li>
                            <li><strong>Customer Relationships:</strong> Estimated useful life from acquisitions</li>
                        </ul>

                        <h3>Goodwill</h3>
                        <p>Goodwill is not amortized but tested annually for impairment. A goodwill write-down means the company overpaid for an acquisition.</p>

                        <div class="example-box">
                            <h4>Example</h4>
                            <p>When Kraft Heinz wrote down $15.4B in goodwill in 2019, it signaled that the brands they acquired were worth far less than they paid. The stock dropped 27% on the announcement.</p>
                        </div>
                    `
                },
                {
                    id: 7,
                    title: 'Reading SEC Filings',
                    subtitle: '10-K, 10-Q, 8-K, and proxy statements',
                    videoId: 'KCeKkCiiRSk',
                    videoTitle: 'How to Read SEC Filings',
                    content: `
                        <h2>SEC Filings: Your Primary Source</h2>
                        <p>SEC filings are the gold standard of financial data. Every public company must file them, and they contain far more detail than earnings press releases.</p>

                        <h3>Key Filing Types</h3>
                        <table>
                            <tr><th>Filing</th><th>Frequency</th><th>What It Contains</th></tr>
                            <tr><td>10-K</td><td>Annual</td><td>Complete financial statements, risk factors, business overview, MD&A</td></tr>
                            <tr><td>10-Q</td><td>Quarterly</td><td>Unaudited quarterly financials, updates</td></tr>
                            <tr><td>8-K</td><td>As needed</td><td>Material events: acquisitions, leadership changes, earnings</td></tr>
                            <tr><td>DEF 14A</td><td>Annual</td><td>Proxy statement: executive comp, board info, shareholder proposals</td></tr>
                            <tr><td>13-F</td><td>Quarterly</td><td>Institutional holdings — what hedge funds own</td></tr>
                        </table>

                        <h3>Where to Focus in a 10-K</h3>
                        <ol>
                            <li><strong>MD&A (Management Discussion & Analysis):</strong> Management's narrative about performance and outlook.</li>
                            <li><strong>Risk Factors:</strong> Legal risks, competitive threats, regulatory issues.</li>
                            <li><strong>Notes to Financial Statements:</strong> The details behind the numbers — accounting policies, debt covenants, off-balance-sheet items.</li>
                            <li><strong>Auditor's Report:</strong> Any qualifications or going-concern warnings.</li>
                        </ol>

                        <div class="key-concept">
                            <h4>Pro Tip</h4>
                            <p>Read the footnotes. The most important information is often buried in the notes. Off-balance-sheet obligations, related party transactions, and accounting policy changes hide there.</p>
                        </div>
                    `
                },
                {
                    id: 8,
                    title: 'Earnings Calls & Guidance',
                    subtitle: 'Decoding what management really means',
                    videoId: 'c-MnSBJOVMU',
                    videoTitle: 'How to Analyze Earnings Calls',
                    content: `
                        <h2>Earnings Calls & Guidance</h2>
                        <p>Quarterly earnings calls are where companies report results, provide guidance, and answer analyst questions. They're a goldmine of qualitative information.</p>

                        <h3>Structure of an Earnings Call</h3>
                        <ol>
                            <li><strong>Safe Harbor Statement:</strong> Legal disclaimer about forward-looking statements.</li>
                            <li><strong>Prepared Remarks:</strong> CEO and CFO present highlights and outlook.</li>
                            <li><strong>Q&A Session:</strong> Analysts grill management on specifics.</li>
                        </ol>

                        <h3>What to Listen For</h3>
                        <ul>
                            <li><strong>Guidance Changes:</strong> Raising, lowering, or narrowing guidance ranges signals management's confidence.</li>
                            <li><strong>Tone Shifts:</strong> A CEO who was bullish last quarter becoming cautious is a red flag.</li>
                            <li><strong>Non-Answers:</strong> When management dodges specific questions, there's usually a reason.</li>
                            <li><strong>Buzzwords:</strong> "Challenging macro environment" often means things are bad.</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>The stock price reaction to earnings isn't about absolute numbers — it's about results vs. expectations. A company can beat estimates and drop if guidance disappoints, or miss estimates and rally if guidance improves.</p>
                        </div>

                        <div class="example-box">
                            <h4>Example</h4>
                            <p>When Netflix added 13M subscribers in Q3 2022 (vs. 4.4M expected), the stock jumped 13% after-hours. The beat vs. expectations mattered far more than the absolute number.</p>
                        </div>
                    `
                }
            ]
        },

        // ====== MODULE 2: Financial Ratios & Analysis ======
        {
            id: 2,
            title: 'Financial Ratios & Analysis',
            description: 'Learn to use liquidity, profitability, leverage, and efficiency ratios to evaluate any company like a professional analyst.',
            chapters: [
                {
                    id: 1,
                    title: 'Liquidity Ratios',
                    subtitle: 'Can the company pay its bills?',
                    videoId: 'TnJBDJgV8QU',
                    videoTitle: 'Liquidity Ratios Explained',
                    content: `
                        <h2>Liquidity Ratios</h2>
                        <p>Liquidity ratios measure a company's ability to meet short-term obligations. If a company can't pay its bills, nothing else matters.</p>

                        <h3>Current Ratio</h3>
                        <div class="formula">Current Ratio = Current Assets / Current Liabilities</div>
                        <p>A ratio above 1.0 means the company can cover short-term obligations. Too high (>3.0) may indicate inefficient use of assets.</p>

                        <h3>Quick Ratio (Acid Test)</h3>
                        <div class="formula">Quick Ratio = (Current Assets - Inventory) / Current Liabilities</div>
                        <p>More conservative than the current ratio because inventory may not be easily liquidated.</p>

                        <h3>Cash Ratio</h3>
                        <div class="formula">Cash Ratio = Cash & Equivalents / Current Liabilities</div>
                        <p>The most conservative liquidity measure. Shows if the company can pay bills with cash on hand alone.</p>

                        <div class="example-box">
                            <h4>Comparing Industries</h4>
                            <p>Tech companies often have current ratios of 2-4x due to large cash holdings. Retailers often operate near 1.0x because they manage inventory tightly. Always compare within industries.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Watch Out</h4>
                            <p>A declining current ratio over several quarters may signal deteriorating financial health. Always look at the trend, not just a single number.</p>
                        </div>
                    `
                },
                {
                    id: 2,
                    title: 'Profitability Ratios',
                    subtitle: 'How efficiently does the company generate profits?',
                    videoId: 'mPbH30eqWvE',
                    videoTitle: 'Profitability Ratios Explained',
                    content: `
                        <h2>Profitability Ratios</h2>
                        <p>Profitability ratios reveal how well a company converts revenue into profit. They're essential for comparing companies of different sizes.</p>

                        <h3>Return on Equity (ROE)</h3>
                        <div class="formula">ROE = Net Income / Shareholders' Equity</div>
                        <p>Measures how effectively management uses shareholders' capital. Warren Buffett looks for consistent ROE above 15%.</p>

                        <h3>Return on Assets (ROA)</h3>
                        <div class="formula">ROA = Net Income / Total Assets</div>
                        <p>Shows how efficiently a company uses all its assets to generate profit. Especially useful for banks.</p>

                        <h3>Return on Invested Capital (ROIC)</h3>
                        <div class="formula">ROIC = NOPAT / Invested Capital</div>
                        <p>The gold standard profitability metric. ROIC above the cost of capital means the company creates value. Below it, the company destroys value.</p>

                        <div class="key-concept">
                            <h4>DuPont Analysis</h4>
                            <p>ROE = Net Margin × Asset Turnover × Equity Multiplier. This decomposition reveals WHETHER high ROE comes from profitability (good), efficiency (good), or leverage (risky).</p>
                        </div>

                        <h3>Margin Ratios</h3>
                        <table>
                            <tr><th>Ratio</th><th>Formula</th><th>What It Tells You</th></tr>
                            <tr><td>Gross Margin</td><td>Gross Profit / Revenue</td><td>Pricing power and production efficiency</td></tr>
                            <tr><td>Operating Margin</td><td>EBIT / Revenue</td><td>Core business profitability</td></tr>
                            <tr><td>Net Margin</td><td>Net Income / Revenue</td><td>Bottom-line profitability after everything</td></tr>
                            <tr><td>EBITDA Margin</td><td>EBITDA / Revenue</td><td>Cash earnings from operations</td></tr>
                        </table>
                    `
                },
                {
                    id: 3,
                    title: 'Leverage & Solvency Ratios',
                    subtitle: 'How much debt risk is the company taking?',
                    videoId: 'ZN3OQNIB-D0',
                    videoTitle: 'Leverage Ratios Explained',
                    content: `
                        <h2>Leverage & Solvency Ratios</h2>
                        <p>Leverage ratios measure how much debt a company uses. Debt amplifies returns in good times but can be fatal in downturns.</p>

                        <h3>Debt-to-Equity Ratio</h3>
                        <div class="formula">D/E = Total Debt / Shareholders' Equity</div>
                        <p>Shows the balance between debt and equity financing. Higher ratios mean more financial risk.</p>

                        <h3>Debt-to-EBITDA</h3>
                        <div class="formula">Net Debt / EBITDA</div>
                        <p>The most commonly used leverage metric in credit analysis. Under 2x is conservative. Over 4x is aggressive. Over 6x is danger zone.</p>

                        <h3>Interest Coverage Ratio</h3>
                        <div class="formula">Interest Coverage = EBIT / Interest Expense</div>
                        <p>Can the company comfortably pay its interest? Below 1.5x is a red flag.</p>

                        <h3>Equity Multiplier</h3>
                        <div class="formula">Equity Multiplier = Total Assets / Shareholders' Equity</div>
                        <p>Higher multiplier means more leverage. Banks typically have equity multipliers of 10-15x.</p>

                        <div class="warning-box">
                            <h4>Leverage Kills</h4>
                            <p>Nearly every major corporate collapse involves excessive leverage. Lehman Brothers operated at 30x+ leverage. When asset values fell just 3%, equity was wiped out.</p>
                        </div>

                        <div class="example-box">
                            <h4>Industry Context</h4>
                            <p>Utilities routinely carry 3-5x debt/EBITDA because of stable cash flows. A tech startup at the same leverage would be dangerously over-levered. Context matters.</p>
                        </div>
                    `
                },
                {
                    id: 4,
                    title: 'Efficiency & Activity Ratios',
                    subtitle: 'How well does the company use its resources?',
                    videoId: '7FjEdOiFaWY',
                    videoTitle: 'Efficiency Ratios Explained',
                    content: `
                        <h2>Efficiency Ratios</h2>
                        <p>Efficiency ratios measure how well a company manages its assets and liabilities to generate sales. They reveal operational excellence or waste.</p>

                        <h3>Inventory Turnover</h3>
                        <div class="formula">Inventory Turnover = COGS / Average Inventory</div>
                        <p>How many times inventory is sold and replaced per year. Higher is generally better but varies wildly by industry.</p>

                        <h3>Days Sales Outstanding (DSO)</h3>
                        <div class="formula">DSO = (Accounts Receivable / Revenue) × 365</div>
                        <p>Average days to collect payment. Rising DSO may signal customers are struggling to pay or the company is loosening credit terms to boost sales.</p>

                        <h3>Days Inventory Outstanding (DIO)</h3>
                        <div class="formula">DIO = (Inventory / COGS) × 365</div>
                        <p>How many days inventory sits before being sold. Rising DIO is a warning sign of slowing demand.</p>

                        <h3>Days Payable Outstanding (DPO)</h3>
                        <div class="formula">DPO = (Accounts Payable / COGS) × 365</div>
                        <p>How long the company takes to pay suppliers. Longer is better for cash flow but can strain supplier relationships.</p>

                        <div class="key-concept">
                            <h4>The Cash Conversion Cycle</h4>
                            <p>CCC = DSO + DIO - DPO. This measures how many days it takes to convert inventory investment back into cash. Amazon's negative CCC means they collect from customers before paying suppliers.</p>
                        </div>

                        <h3>Asset Turnover</h3>
                        <div class="formula">Asset Turnover = Revenue / Total Assets</div>
                        <p>Measures how efficiently assets generate revenue. Walmart: ~2.5x (high volume, low margin). Software companies: ~0.5x (low assets, high margin).</p>
                    `
                },
                {
                    id: 5,
                    title: 'Valuation Multiples',
                    subtitle: 'P/E, EV/EBITDA, P/S, and when to use each',
                    videoId: '0G_Eu4MjpLg',
                    videoTitle: 'Valuation Multiples Explained',
                    content: `
                        <h2>Valuation Multiples</h2>
                        <p>Valuation multiples allow quick comparison of companies by normalizing price against a financial metric. They're the most commonly used valuation tool on Wall Street.</p>

                        <h3>Price-to-Earnings (P/E)</h3>
                        <div class="formula">P/E = Share Price / Earnings Per Share</div>
                        <p>The most famous multiple. A P/E of 20 means investors pay $20 for every $1 of earnings. Higher P/E implies higher growth expectations.</p>

                        <h3>Enterprise Value / EBITDA</h3>
                        <div class="formula">EV/EBITDA = Enterprise Value / EBITDA</div>
                        <p>Capital-structure neutral. Enterprise Value = Market Cap + Debt - Cash. Preferred by most professional investors because it's comparable across different capital structures.</p>

                        <h3>Price-to-Sales (P/S)</h3>
                        <div class="formula">P/S = Market Cap / Revenue</div>
                        <p>Used for unprofitable or early-stage companies where earnings don't exist yet. The only multiple that works for pre-profit companies.</p>

                        <h3>Price-to-Book (P/B)</h3>
                        <div class="formula">P/B = Market Cap / Book Value of Equity</div>
                        <p>Useful for banks, insurance, and asset-heavy businesses. A P/B below 1.0 means the stock trades below liquidation value.</p>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>Multiples are relative, not absolute. A P/E of 30 can be cheap for a company growing 50% annually, or expensive for a company growing 5%. Always consider what growth rate the multiple implies.</p>
                        </div>

                        <table>
                            <tr><th>Multiple</th><th>Best For</th><th>Limitations</th></tr>
                            <tr><td>P/E</td><td>Profitable, stable companies</td><td>Useless for unprofitable companies</td></tr>
                            <tr><td>EV/EBITDA</td><td>Cross-company comparison</td><td>Ignores CapEx differences</td></tr>
                            <tr><td>P/S</td><td>High-growth, unprofitable</td><td>Ignores profitability entirely</td></tr>
                            <tr><td>P/B</td><td>Banks, asset-heavy</td><td>Irrelevant for asset-light businesses</td></tr>
                        </table>
                    `
                },
                {
                    id: 6,
                    title: 'Comparable Company Analysis',
                    subtitle: 'Building and interpreting comp tables',
                    videoId: 'XVg3L-Bg7-Q',
                    videoTitle: 'Comparable Company Analysis',
                    content: `
                        <h2>Comparable Company Analysis (Comps)</h2>
                        <p>Comps is the most frequently used valuation methodology on Wall Street. The core idea: similar companies should trade at similar valuations.</p>

                        <h3>Step-by-Step Process</h3>
                        <ol>
                            <li><strong>Select comparable companies:</strong> Same industry, similar size, business model, and growth profile.</li>
                            <li><strong>Gather financial data:</strong> Revenue, EBITDA, earnings, growth rates, margins.</li>
                            <li><strong>Calculate multiples:</strong> EV/EBITDA, P/E, EV/Revenue for each comp.</li>
                            <li><strong>Determine the range:</strong> Find median, mean, and range of multiples.</li>
                            <li><strong>Apply to your company:</strong> Multiply your company's metrics by the comp multiples to get an implied value range.</li>
                        </ol>

                        <div class="example-box">
                            <h4>Example: Valuing a SaaS Company</h4>
                            <p>If comparable SaaS companies trade at 15-20x EV/Revenue, and your target has $100M revenue, the implied enterprise value is $1.5B-$2.0B. Subtract net debt to get equity value.</p>
                        </div>

                        <h3>Selecting Good Comps</h3>
                        <p>The quality of your analysis depends on selecting appropriate peers. Consider:</p>
                        <ul>
                            <li>Industry and sub-industry</li>
                            <li>Revenue size (within 0.5x-2x)</li>
                            <li>Growth rate (similar trajectory)</li>
                            <li>Margin profile</li>
                            <li>Geographic focus</li>
                            <li>Business model (recurring vs. one-time revenue)</li>
                        </ul>

                        <div class="warning-box">
                            <h4>Common Pitfall</h4>
                            <p>Don't just pick the 5 highest-valued comps to justify a high price. Cherry-picking comps is intellectually dishonest and will be called out by experienced investors.</p>
                        </div>
                    `
                },
                {
                    id: 7,
                    title: 'Putting It All Together',
                    subtitle: 'A complete financial analysis walkthrough',
                    videoId: 'l6N8Gri7AlQ',
                    videoTitle: 'Complete Financial Analysis',
                    content: `
                        <h2>Integrated Financial Analysis</h2>
                        <p>Individual ratios tell part of the story. Combining them creates a comprehensive picture of a company's financial health.</p>

                        <h3>The Analysis Framework</h3>
                        <ol>
                            <li><strong>Profitability:</strong> Is the company making money? Are margins expanding or contracting?</li>
                            <li><strong>Growth:</strong> How fast is revenue growing? Is growth accelerating or decelerating?</li>
                            <li><strong>Efficiency:</strong> Is the company using its resources well? Is the CCC improving?</li>
                            <li><strong>Leverage:</strong> How much debt risk exists? Can the company service its debt?</li>
                            <li><strong>Valuation:</strong> Is the stock cheap or expensive relative to fundamentals?</li>
                        </ol>

                        <div class="key-concept">
                            <h4>The Checklist</h4>
                            <p>Professional analysts check: (1) Revenue growth trend, (2) Margin expansion/contraction, (3) Cash flow vs. reported earnings, (4) Debt levels and coverage, (5) Working capital trends, (6) Return on capital vs. cost of capital, (7) Valuation vs. peers.</p>
                        </div>

                        <h3>Red Flags to Watch For</h3>
                        <ul>
                            <li>Revenue growing but cash flow declining</li>
                            <li>Receivables growing faster than revenue</li>
                            <li>Inventory building without corresponding sales growth</li>
                            <li>Frequent "one-time" charges</li>
                            <li>Growing gap between GAAP and non-GAAP earnings</li>
                            <li>Management selling stock while the company buys back shares</li>
                            <li>Auditor changes or qualified opinions</li>
                        </ul>

                        <div class="example-box">
                            <h4>Practice Exercise</h4>
                            <p>Pick any public company. Pull up its 10-K on SEC EDGAR. Calculate the key ratios discussed in this module. Compare them to 3 competitors. Write a one-page summary of the company's financial health. This exercise alone will teach you more than a semester of accounting classes.</p>
                        </div>
                    `
                }
            ]
        },

        // ====== MODULE 3: Excel for Finance ======
        {
            id: 3,
            title: 'Excel for Finance',
            description: 'Master the essential Excel skills used daily in investment banking, private equity, and hedge funds.',
            chapters: [
                {
                    id: 1,
                    title: 'Essential Functions & Shortcuts',
                    subtitle: 'VLOOKUP, INDEX/MATCH, SUMIFS, and keyboard mastery',
                    videoId: 'Jl0Qk63z2ZY',
                    videoTitle: 'Excel Functions for Finance',
                    content: `
                        <h2>Essential Excel for Finance</h2>
                        <p>Speed in Excel is a differentiator on Wall Street. Analysts who use the mouse are immediately flagged as juniors. Master these functions and shortcuts.</p>

                        <h3>Must-Know Functions</h3>
                        <table>
                            <tr><th>Function</th><th>Use Case</th><th>Example</th></tr>
                            <tr><td>VLOOKUP / XLOOKUP</td><td>Looking up data from another table</td><td>Pull company data by ticker</td></tr>
                            <tr><td>INDEX/MATCH</td><td>More flexible lookup</td><td>Two-way lookups, left-lookups</td></tr>
                            <tr><td>SUMIFS / COUNTIFS</td><td>Conditional aggregation</td><td>Sum revenue by region and product</td></tr>
                            <tr><td>IF / IFS / IFERROR</td><td>Conditional logic</td><td>Flag cells based on thresholds</td></tr>
                            <tr><td>OFFSET / INDIRECT</td><td>Dynamic ranges</td><td>Auto-expanding charts and tables</td></tr>
                        </table>

                        <h3>Critical Shortcuts</h3>
                        <table>
                            <tr><th>Shortcut</th><th>Action</th></tr>
                            <tr><td>Ctrl + 1</td><td>Format cells dialog</td></tr>
                            <tr><td>F2</td><td>Edit cell</td></tr>
                            <tr><td>F4</td><td>Toggle absolute/relative reference</td></tr>
                            <tr><td>Ctrl + Shift + L</td><td>Toggle filters</td></tr>
                            <tr><td>Alt + =</td><td>AutoSum</td></tr>
                            <tr><td>Ctrl + D</td><td>Fill down</td></tr>
                            <tr><td>Ctrl + ;</td><td>Insert today's date</td></tr>
                        </table>

                        <div class="key-concept">
                            <h4>Pro Tip</h4>
                            <p>INDEX/MATCH is strictly superior to VLOOKUP. It handles left lookups, doesn't break when columns are inserted, and is more efficient. Switch now.</p>
                        </div>
                    `
                },
                {
                    id: 2,
                    title: 'Financial Statement Modeling',
                    subtitle: 'Building a three-statement model from scratch',
                    videoId: 'vB-HSty1R0E',
                    videoTitle: 'Three Statement Model in Excel',
                    content: `
                        <h2>Building a Three-Statement Model</h2>
                        <p>The three-statement model links the income statement, balance sheet, and cash flow statement. It's the foundation of all financial modeling.</p>

                        <h3>Model Structure</h3>
                        <ol>
                            <li><strong>Assumptions Tab:</strong> All inputs in one place — revenue growth, margins, CapEx, working capital days.</li>
                            <li><strong>Income Statement:</strong> Revenue → COGS → Gross Profit → OpEx → EBIT → Net Income</li>
                            <li><strong>Balance Sheet:</strong> Assets = Liabilities + Equity. Driven by IS and assumptions.</li>
                            <li><strong>Cash Flow Statement:</strong> Derived from IS and BS changes. Must link back to BS cash balance.</li>
                        </ol>

                        <h3>Key Linkages</h3>
                        <ul>
                            <li>Net income flows from IS to retained earnings on BS</li>
                            <li>D&A flows from IS to CFO and reduces PP&E on BS</li>
                            <li>CapEx flows from CFI and increases PP&E on BS</li>
                            <li>Working capital changes flow to CFO and link to BS current items</li>
                            <li>Ending cash on CFS must equal cash on BS</li>
                        </ul>

                        <div class="key-concept">
                            <h4>The Balancing Act</h4>
                            <p>If your balance sheet doesn't balance, you have a circular reference or a missing link. The most common error: forgetting to flow retained earnings correctly.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Best Practice</h4>
                            <p>Always use blue font for inputs/assumptions and black for formulas. Never hard-code numbers in formulas. Use consistent formatting. These aren't suggestions — they're requirements in professional finance.</p>
                        </div>
                    `
                },
                {
                    id: 3,
                    title: 'Sensitivity & Scenario Analysis',
                    subtitle: 'Data tables, scenario manager, and stress testing',
                    videoId: 'A2M7yFCxf9c',
                    videoTitle: 'Sensitivity Analysis in Excel',
                    content: `
                        <h2>Sensitivity & Scenario Analysis</h2>
                        <p>Real financial analysis isn't about getting one "right" answer — it's about understanding the range of possible outcomes.</p>

                        <h3>One-Way Data Table</h3>
                        <p>Shows how one output changes as you vary one input:</p>
                        <ul>
                            <li>Example: How does share price change as you vary revenue growth from 5% to 25%?</li>
                            <li>Use Excel's Data Table feature (What-If Analysis → Data Table)</li>
                        </ul>

                        <h3>Two-Way Data Table</h3>
                        <p>The workhorse of investment banking. Shows how one output changes as you vary two inputs simultaneously:</p>
                        <ul>
                            <li>Example: Implied share price at different revenue growth rates AND exit multiples</li>
                            <li>Creates a matrix of outcomes — essential for presentations to investment committees</li>
                        </ul>

                        <h3>Scenario Analysis</h3>
                        <p>Define discrete scenarios with different assumptions:</p>
                        <table>
                            <tr><th>Scenario</th><th>Revenue Growth</th><th>Margin</th><th>Multiple</th></tr>
                            <tr><td>Bull Case</td><td>25%</td><td>30%</td><td>20x</td></tr>
                            <tr><td>Base Case</td><td>15%</td><td>25%</td><td>15x</td></tr>
                            <tr><td>Bear Case</td><td>5%</td><td>18%</td><td>10x</td></tr>
                        </table>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>The goal isn't to predict which scenario will happen. It's to understand the asymmetry: is the upside from the bull case larger than the downside from the bear case? That's how hedge funds think about risk/reward.</p>
                        </div>
                    `
                },
                {
                    id: 4,
                    title: 'Charts & Data Visualization',
                    subtitle: 'Creating professional financial charts',
                    videoId: 'MdW42GRYLa0',
                    videoTitle: 'Excel Charts for Finance',
                    content: `
                        <h2>Financial Data Visualization</h2>
                        <p>A well-designed chart can convey in seconds what a table of numbers takes minutes to interpret. In presentations, charts are your primary communication tool.</p>

                        <h3>Essential Chart Types</h3>
                        <ul>
                            <li><strong>Bar/Column Charts:</strong> Comparing values across categories (revenue by segment, comp analysis)</li>
                            <li><strong>Line Charts:</strong> Showing trends over time (stock price, revenue growth)</li>
                            <li><strong>Waterfall Charts:</strong> Bridge analysis (revenue walk, EBITDA bridge)</li>
                            <li><strong>Scatter Plots:</strong> Correlation analysis (EV/EBITDA vs. growth rate)</li>
                            <li><strong>Stacked Bar:</strong> Composition analysis (revenue mix, capital structure)</li>
                        </ul>

                        <h3>Formatting Standards</h3>
                        <ul>
                            <li>Remove gridlines — they add visual noise</li>
                            <li>Use a consistent, muted color palette</li>
                            <li>Label axes clearly with units</li>
                            <li>Add a clear title that tells the story</li>
                            <li>Right-align numbers, left-align text</li>
                            <li>Source your data at the bottom</li>
                        </ul>

                        <div class="key-concept">
                            <h4>The "So What" Test</h4>
                            <p>Every chart should pass the "so what" test. A reader should immediately understand the insight. If they have to study it for 30 seconds, redesign it.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Common Mistakes</h4>
                            <p>Never use 3D charts in finance — they distort values. Avoid pie charts for more than 4 categories. Don't start your y-axis at a misleading value to exaggerate trends.</p>
                        </div>
                    `
                },
                {
                    id: 5,
                    title: 'Pivot Tables & Power Query',
                    subtitle: 'Handling large datasets efficiently',
                    videoId: 'qu-AK0Hv0b4',
                    videoTitle: 'Pivot Tables for Finance',
                    content: `
                        <h2>Pivot Tables & Power Query</h2>
                        <p>When working with large datasets — trade data, financial databases, portfolio holdings — Pivot Tables and Power Query are indispensable.</p>

                        <h3>Pivot Tables</h3>
                        <p>Pivot Tables summarize, analyze, and explore large datasets without formulas:</p>
                        <ul>
                            <li>Drag fields to Rows, Columns, Values, and Filters</li>
                            <li>Summarize by SUM, COUNT, AVERAGE, or custom calculations</li>
                            <li>Group dates by year, quarter, month</li>
                            <li>Create calculated fields for custom metrics</li>
                        </ul>

                        <h3>Power Query</h3>
                        <p>Power Query automates data import and transformation:</p>
                        <ul>
                            <li>Import from CSV, web, databases, APIs</li>
                            <li>Clean and transform data (split columns, filter, merge)</li>
                            <li>Combine multiple data sources</li>
                            <li>Refresh with one click when source data updates</li>
                        </ul>

                        <div class="example-box">
                            <h4>Real-World Application</h4>
                            <p>A hedge fund analyst might use Power Query to pull daily price data for 500 stocks, pivot tables to calculate sector-level returns, and charts to visualize performance. What once took hours now takes minutes.</p>
                        </div>

                        <div class="key-concept">
                            <h4>Pro Tip</h4>
                            <p>Learn keyboard shortcuts for pivot tables: Alt+N+V to create, Alt+F5 to refresh. Speed matters when your PM is standing behind your desk asking for updated numbers.</p>
                        </div>
                    `
                },
                {
                    id: 6,
                    title: 'VBA & Macros for Finance',
                    subtitle: 'Automating repetitive tasks',
                    videoId: 'GqzefYuszX4',
                    videoTitle: 'VBA for Financial Modeling',
                    content: `
                        <h2>VBA & Macros</h2>
                        <p>VBA (Visual Basic for Applications) lets you automate repetitive tasks in Excel. While Python is increasingly popular, VBA remains essential for Excel-heavy workflows.</p>

                        <h3>Common Finance Uses</h3>
                        <ul>
                            <li><strong>Report Generation:</strong> Automatically format and distribute weekly reports</li>
                            <li><strong>Data Cleanup:</strong> Standardize messy data imports from Bloomberg/FactSet</li>
                            <li><strong>Model Automation:</strong> Run scenarios and compile results automatically</li>
                            <li><strong>Portfolio Tools:</strong> Calculate P&L, generate trade tickets, check risk limits</li>
                        </ul>

                        <h3>Essential VBA Concepts</h3>
                        <ul>
                            <li><strong>Variables & Data Types:</strong> Dim, Long, Double, String, Boolean</li>
                            <li><strong>Loops:</strong> For Each, For Next, Do While — iterate through cells and ranges</li>
                            <li><strong>Conditionals:</strong> If/Then/Else for decision logic</li>
                            <li><strong>Range Objects:</strong> Cells, Range, Offset — manipulating spreadsheet data</li>
                            <li><strong>Workbook/Worksheet:</strong> Working across files and sheets</li>
                        </ul>

                        <div class="key-concept">
                            <h4>When to Use VBA vs. Python</h4>
                            <p>Use VBA when the output lives in Excel and users need to interact with it. Use Python for data analysis, API calls, and anything that doesn't need to be in a spreadsheet.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Security Note</h4>
                            <p>Never enable macros from unknown sources. Malicious VBA code can access your file system. In finance, this is especially dangerous given the sensitivity of the data.</p>
                        </div>
                    `
                },
                {
                    id: 7,
                    title: 'Monte Carlo Simulation',
                    subtitle: 'Probabilistic modeling in Excel',
                    videoId: '7ESK5V_yfTk',
                    videoTitle: 'Monte Carlo Simulation in Excel',
                    content: `
                        <h2>Monte Carlo Simulation</h2>
                        <p>Monte Carlo simulation uses random sampling to model uncertainty. Instead of a single forecast, you get a distribution of possible outcomes.</p>

                        <h3>How It Works</h3>
                        <ol>
                            <li>Define your model with uncertain inputs (revenue growth, margins, etc.)</li>
                            <li>Assign probability distributions to each input (normal, uniform, triangular)</li>
                            <li>Run thousands of simulations, each with randomly sampled inputs</li>
                            <li>Analyze the distribution of outputs</li>
                        </ol>

                        <h3>Excel Implementation</h3>
                        <ul>
                            <li><strong>RAND():</strong> Generates uniform random numbers between 0 and 1</li>
                            <li><strong>NORM.INV(RAND(), mean, stdev):</strong> Normal distribution random numbers</li>
                            <li><strong>Data Tables:</strong> Run multiple simulations without VBA</li>
                            <li><strong>VBA Loop:</strong> For more complex models, loop and record results</li>
                        </ul>

                        <div class="example-box">
                            <h4>Portfolio Risk Example</h4>
                            <p>Simulate 10,000 scenarios of portfolio returns using historical volatility and correlation. The 5th percentile of outcomes is your Value at Risk (VaR). If it shows a 5% chance of losing more than $2M, is that risk acceptable?</p>
                        </div>

                        <h3>Interpreting Results</h3>
                        <ul>
                            <li><strong>Mean:</strong> Expected value of the output</li>
                            <li><strong>Standard Deviation:</strong> Uncertainty around the mean</li>
                            <li><strong>Percentiles:</strong> P10, P50, P90 show the range of outcomes</li>
                            <li><strong>Probability of Loss:</strong> What % of simulations result in negative outcomes?</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>Monte Carlo doesn't predict the future — it maps the landscape of possibilities. The value is in understanding the shape of risk, not in any single simulated outcome.</p>
                        </div>
                    `
                }
            ]
        },

        // ====== MODULE 4: Financial Modeling ======
        {
            id: 4,
            title: 'Financial Modeling',
            description: 'Build the models that drive billion-dollar decisions: DCF, LBO, M&A, and comparable analysis.',
            chapters: [
                {
                    id: 1,
                    title: 'Discounted Cash Flow (DCF)',
                    subtitle: 'The gold standard of intrinsic valuation',
                    videoId: 'fd_emLLzJnk',
                    videoTitle: 'DCF Model Step by Step',
                    content: `
                        <h2>Discounted Cash Flow Analysis</h2>
                        <p>The DCF is the foundation of intrinsic valuation. The core principle: a company is worth the present value of all its future free cash flows.</p>

                        <div class="formula">Enterprise Value = Σ FCFt / (1 + WACC)^t + Terminal Value / (1 + WACC)^n</div>

                        <h3>Building a DCF: Step by Step</h3>
                        <ol>
                            <li><strong>Project Free Cash Flows:</strong> Typically 5-10 years based on your financial model.</li>
                            <li><strong>Calculate WACC:</strong> Weighted Average Cost of Capital — the discount rate.</li>
                            <li><strong>Estimate Terminal Value:</strong> Value beyond the projection period (perpetuity growth or exit multiple).</li>
                            <li><strong>Discount to Present Value:</strong> Apply WACC to each year's cash flow.</li>
                            <li><strong>Calculate Equity Value:</strong> Enterprise Value - Net Debt = Equity Value.</li>
                        </ol>

                        <h3>WACC Components</h3>
                        <div class="formula">WACC = (E/V × Re) + (D/V × Rd × (1-T))</div>
                        <ul>
                            <li><strong>Cost of Equity (Re):</strong> Usually from CAPM: Rf + β × (Rm - Rf)</li>
                            <li><strong>Cost of Debt (Rd):</strong> Interest rate on the company's debt</li>
                            <li><strong>Tax Rate (T):</strong> Marginal tax rate for the tax shield on debt</li>
                        </ul>

                        <div class="warning-box">
                            <h4>The Dirty Secret</h4>
                            <p>70-80% of a DCF's value comes from the terminal value, which is the most uncertain part. Small changes in the terminal growth rate or exit multiple dramatically swing the output. Always sensitivity-test these assumptions.</p>
                        </div>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>A DCF is only as good as its assumptions. Garbage in, garbage out. The real value of building a DCF is the discipline of thinking through each assumption explicitly.</p>
                        </div>
                    `
                },
                {
                    id: 2,
                    title: 'LBO Modeling',
                    subtitle: 'How private equity creates value with leverage',
                    videoId: 'SnPfJOyGm_Q',
                    videoTitle: 'LBO Model Tutorial',
                    content: `
                        <h2>Leveraged Buyout (LBO) Modeling</h2>
                        <p>An LBO is when a private equity firm acquires a company primarily using debt. The model determines whether the deal can generate adequate returns (typically 20%+ IRR).</p>

                        <h3>LBO Mechanics</h3>
                        <ol>
                            <li><strong>Acquisition:</strong> PE firm buys the company at a certain EBITDA multiple.</li>
                            <li><strong>Financing:</strong> 60-80% debt, 20-40% equity contribution.</li>
                            <li><strong>Operations:</strong> Grow EBITDA through revenue growth, cost cutting, or add-on acquisitions.</li>
                            <li><strong>Debt Paydown:</strong> Use free cash flow to pay down debt over 3-7 years.</li>
                            <li><strong>Exit:</strong> Sell at a (hopefully) higher multiple than entry.</li>
                        </ol>

                        <h3>Sources of Returns</h3>
                        <ul>
                            <li><strong>EBITDA Growth:</strong> Growing the business organically or through acquisitions</li>
                            <li><strong>Multiple Expansion:</strong> Selling at a higher multiple than purchase</li>
                            <li><strong>Debt Paydown:</strong> Reducing debt increases equity value even if EV stays flat</li>
                        </ul>

                        <h3>Key Metrics</h3>
                        <div class="formula">IRR (Internal Rate of Return) — must exceed the fund's hurdle rate</div>
                        <div class="formula">MOIC (Multiple on Invested Capital) = Exit Equity / Entry Equity</div>

                        <div class="example-box">
                            <h4>Example</h4>
                            <p>Buy a company at 8x EBITDA ($100M EBITDA = $800M EV). Put in $240M equity, $560M debt. Over 5 years, grow EBITDA to $150M, exit at 9x ($1.35B). Pay down $200M debt. Equity value: $1.35B - $360M debt = $990M. MOIC: 4.1x. IRR: ~33%.</p>
                        </div>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>The best LBO candidates have: stable, predictable cash flows; low CapEx requirements; strong market position; cost reduction opportunities; and the ability to service significant debt.</p>
                        </div>
                    `
                },
                {
                    id: 3,
                    title: 'M&A Modeling',
                    subtitle: 'Accretion/dilution and merger analysis',
                    videoId: 'P_u9a4LmIGo',
                    videoTitle: 'M&A Model Tutorial',
                    content: `
                        <h2>Merger & Acquisition Modeling</h2>
                        <p>M&A models analyze whether an acquisition creates or destroys value for the acquirer's shareholders. The key question: is the deal accretive or dilutive to EPS?</p>

                        <h3>Key Concepts</h3>
                        <ul>
                            <li><strong>Accretive:</strong> Pro forma EPS is higher than the acquirer's standalone EPS. Good for shareholders.</li>
                            <li><strong>Dilutive:</strong> Pro forma EPS is lower. May still be justified by strategic value.</li>
                            <li><strong>Purchase Premium:</strong> The percentage above the target's current market price. Typically 20-40%.</li>
                            <li><strong>Synergies:</strong> Cost savings or revenue enhancements from combining the companies.</li>
                        </ul>

                        <h3>Building the Model</h3>
                        <ol>
                            <li><strong>Transaction Assumptions:</strong> Purchase price, premium, payment method (cash/stock/mix).</li>
                            <li><strong>Sources & Uses:</strong> How the deal is financed and where the money goes.</li>
                            <li><strong>Goodwill Calculation:</strong> Purchase price minus fair value of net assets acquired.</li>
                            <li><strong>Pro Forma Income Statement:</strong> Combine both companies' financials, add synergies, subtract new costs.</li>
                            <li><strong>Accretion/Dilution:</strong> Compare pro forma EPS to standalone acquirer EPS.</li>
                        </ol>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>The payment method matters enormously. Using stock dilutes existing shareholders but preserves cash. Using cash depletes reserves but avoids dilution. The optimal mix depends on the acquirer's stock valuation and balance sheet strength.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Synergy Trap</h4>
                            <p>Buyers consistently overestimate synergies. Studies show 60-80% of M&A deals destroy value for acquirers. The winner's curse is real — whoever pays the most usually overpaid.</p>
                        </div>
                    `
                },
                {
                    id: 4,
                    title: 'Precedent Transaction Analysis',
                    subtitle: 'What others paid for similar companies',
                    videoId: 'Im01WNRCY4s',
                    videoTitle: 'Precedent Transactions Explained',
                    content: `
                        <h2>Precedent Transaction Analysis</h2>
                        <p>Precedent transactions (or "precedents") look at what acquirers actually paid for comparable companies in past M&A deals.</p>

                        <h3>Why Precedents Matter</h3>
                        <p>Unlike trading comps (which reflect public market valuations), precedents reflect what buyers actually paid in negotiated transactions. They include:</p>
                        <ul>
                            <li>Control premiums (20-40% above market price)</li>
                            <li>Synergy assumptions baked into the price</li>
                            <li>Negotiation dynamics and competitive bidding</li>
                        </ul>

                        <h3>Building a Precedent Table</h3>
                        <ol>
                            <li>Identify relevant M&A transactions in the same industry</li>
                            <li>Gather deal terms: price, premium, multiples paid</li>
                            <li>Calculate implied multiples (EV/EBITDA, EV/Revenue, P/E)</li>
                            <li>Adjust for market conditions and deal-specific factors</li>
                            <li>Apply the range to your target</li>
                        </ol>

                        <div class="example-box">
                            <h4>Example</h4>
                            <p>If the last 10 software acquisitions paid 15-25x EV/EBITDA, and your target has $50M EBITDA, the implied value range is $750M-$1.25B. This gives the board a defensible range for negotiation.</p>
                        </div>

                        <h3>Limitations</h3>
                        <ul>
                            <li>Past deals may not reflect current market conditions</li>
                            <li>Each deal has unique circumstances and synergies</li>
                            <li>Small sample sizes can skew results</li>
                            <li>Deal terms beyond price (earnouts, escrows) aren't captured in multiples</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>Precedents typically give higher valuations than trading comps because they include control premiums. The "football field" chart showing multiple valuation methodologies is standard in investment banking pitchbooks.</p>
                        </div>
                    `
                },
                {
                    id: 5,
                    title: 'WACC & Cost of Capital',
                    subtitle: 'Calculating the discount rate',
                    videoId: 'ved0 OAfAp4',
                    videoTitle: 'WACC Calculation Tutorial',
                    content: `
                        <h2>WACC & Cost of Capital</h2>
                        <p>The discount rate is arguably the most important input in any valuation. Getting it wrong by even 1-2% can swing a valuation by 20-30%.</p>

                        <h3>WACC Formula</h3>
                        <div class="formula">WACC = (E/V × Re) + (D/V × Rd × (1-T))</div>

                        <h3>Cost of Equity: CAPM</h3>
                        <div class="formula">Re = Rf + β × (Rm - Rf)</div>
                        <ul>
                            <li><strong>Risk-Free Rate (Rf):</strong> 10-year US Treasury yield</li>
                            <li><strong>Beta (β):</strong> Measure of stock's sensitivity to market movements. β > 1 means more volatile than market.</li>
                            <li><strong>Market Risk Premium (Rm - Rf):</strong> Historical average ~5-7%</li>
                        </ul>

                        <h3>Cost of Debt</h3>
                        <ul>
                            <li>Use the yield on the company's outstanding bonds</li>
                            <li>Or: credit rating-based spread + risk-free rate</li>
                            <li>After-tax cost: Rd × (1 - Tax Rate) because interest is tax-deductible</li>
                        </ul>

                        <h3>Capital Structure Weights</h3>
                        <p>Use market values, not book values:</p>
                        <ul>
                            <li><strong>Equity Weight:</strong> Market cap / (Market cap + Market value of debt)</li>
                            <li><strong>Debt Weight:</strong> Market value of debt / (Market cap + Market value of debt)</li>
                        </ul>

                        <div class="warning-box">
                            <h4>Common Mistakes</h4>
                            <p>Using book value weights instead of market value. Using a beta from Yahoo Finance without understanding what it represents. Not adjusting for size premiums for small companies. Each error compounds.</p>
                        </div>

                        <div class="key-concept">
                            <h4>Key Concept</h4>
                            <p>WACC should reflect the riskiness of the cash flows being discounted, not the company's existing capital structure. For project-level analysis, use a project-specific discount rate.</p>
                        </div>
                    `
                },
                {
                    id: 6,
                    title: 'Terminal Value',
                    subtitle: 'Perpetuity growth vs. exit multiple approaches',
                    videoId: 'hKJL5wNjBfE',
                    videoTitle: 'Terminal Value in DCF',
                    content: `
                        <h2>Terminal Value</h2>
                        <p>Terminal value captures all cash flows beyond your explicit forecast period. It typically represents 60-80% of total enterprise value — which is both powerful and dangerous.</p>

                        <h3>Method 1: Perpetuity Growth</h3>
                        <div class="formula">TV = FCFn × (1 + g) / (WACC - g)</div>
                        <p>Assumes cash flows grow at a constant rate forever. The growth rate (g) should not exceed long-term GDP growth (2-3%).</p>

                        <h3>Method 2: Exit Multiple</h3>
                        <div class="formula">TV = EBITDAn × Exit Multiple</div>
                        <p>Assumes the company is sold at a comparable multiple in the terminal year. More intuitive but introduces circular reasoning.</p>

                        <h3>Choosing a Terminal Growth Rate</h3>
                        <ul>
                            <li>Must be below long-term nominal GDP growth (~3-4%)</li>
                            <li>A company can't grow faster than the economy forever</li>
                            <li>Typical range: 2-3% for mature companies</li>
                            <li>Higher growth = higher terminal value = higher stock price</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Cross-Check</h4>
                            <p>Best practice: calculate terminal value using BOTH methods and compare. If they give wildly different answers, investigate why. The perpetuity method implies a certain exit multiple and vice versa.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Sensitivity Warning</h4>
                            <p>A 1% change in terminal growth rate can change your DCF output by 15-25%. A 1x change in exit multiple can swing it 10-15%. This is why sensitivity tables around these inputs are mandatory.</p>
                        </div>
                    `
                },
                {
                    id: 7,
                    title: 'Sum-of-the-Parts Valuation',
                    subtitle: 'Valuing conglomerates and multi-segment businesses',
                    videoId: 'Qh-T0GhkbDM',
                    videoTitle: 'Sum of the Parts Valuation',
                    content: `
                        <h2>Sum-of-the-Parts (SOTP) Valuation</h2>
                        <p>SOTP values each business segment separately using the most appropriate methodology, then adds them together. Essential for conglomerates and diversified companies.</p>

                        <h3>When to Use SOTP</h3>
                        <ul>
                            <li>Company operates in multiple distinct businesses</li>
                            <li>Segments have very different growth, margins, and risk profiles</li>
                            <li>A single multiple doesn't capture the full value</li>
                            <li>Evaluating potential breakup or spin-off scenarios</li>
                        </ul>

                        <h3>Process</h3>
                        <ol>
                            <li>Identify distinct business segments from financial reporting</li>
                            <li>Select appropriate peer groups for each segment</li>
                            <li>Value each segment using the most relevant methodology (comps, DCF, etc.)</li>
                            <li>Sum the segment values to get total enterprise value</li>
                            <li>Subtract net debt and add any non-operating assets</li>
                        </ol>

                        <div class="example-box">
                            <h4>Example: Amazon SOTP</h4>
                            <p>AWS (cloud): Valued at 20x EBITDA using cloud comps = $1.2T. E-commerce: 1.5x Revenue using retail comps = $900B. Advertising: 15x Revenue using ad-tech comps = $750B. Total before adjustments significantly exceeds market cap, suggesting a "conglomerate discount."</p>
                        </div>

                        <h3>The Conglomerate Discount</h3>
                        <p>Conglomerates often trade at 10-20% below the sum of their parts because:</p>
                        <ul>
                            <li>Management attention is divided</li>
                            <li>Capital allocation may be suboptimal</li>
                            <li>Investors prefer pure-play exposure</li>
                            <li>Corporate overhead adds costs</li>
                        </ul>

                        <div class="key-concept">
                            <h4>Activist Opportunity</h4>
                            <p>When the conglomerate discount is too large, activist investors push for spin-offs or breakups to "unlock value." This is how many activist campaigns begin.</p>
                        </div>
                    `
                },
                {
                    id: 8,
                    title: 'Model Best Practices',
                    subtitle: 'Formatting, auditing, and presentation standards',
                    videoId: 'CB_GV9hhrxY',
                    videoTitle: 'Financial Modeling Best Practices',
                    content: `
                        <h2>Modeling Best Practices</h2>
                        <p>A model that gives the right answer but is messy, hard to follow, or error-prone is a dangerous model. Professional standards exist for a reason.</p>

                        <h3>Formatting Standards</h3>
                        <table>
                            <tr><th>Convention</th><th>Meaning</th></tr>
                            <tr><td>Blue font</td><td>Hard-coded inputs/assumptions</td></tr>
                            <tr><td>Black font</td><td>Formulas and calculations</td></tr>
                            <tr><td>Green font</td><td>Links to other sheets</td></tr>
                            <tr><td>Red font</td><td>Links to external files</td></tr>
                            <tr><td>Yellow highlight</td><td>Cells that need review or updating</td></tr>
                        </table>

                        <h3>Structural Best Practices</h3>
                        <ul>
                            <li>One row, one formula — never change formulas mid-row</li>
                            <li>No hard-coded numbers inside formulas</li>
                            <li>All assumptions on a dedicated tab</li>
                            <li>Time flows left to right, line items top to bottom</li>
                            <li>Use consistent column widths and date headers</li>
                            <li>Include a table of contents and version log</li>
                        </ul>

                        <h3>Error Checking</h3>
                        <ul>
                            <li>Balance sheet must balance (Assets = L + E)</li>
                            <li>Cash flow must tie to balance sheet cash change</li>
                            <li>Check signs: expenses should be negative or positive consistently</li>
                            <li>Build in error checks with conditional formatting</li>
                            <li>Use Ctrl + ~ to view formulas and spot hard-codes</li>
                        </ul>

                        <div class="key-concept">
                            <h4>The 5-Second Rule</h4>
                            <p>Anyone should be able to open your model and understand the structure within 5 seconds. Clear tab naming, consistent formatting, and logical flow make this possible.</p>
                        </div>

                        <div class="warning-box">
                            <h4>Career Impact</h4>
                            <p>A messy model with the right answer is worse than a clean model with minor errors. The clean model can be fixed. The messy model will be thrown out. Your modeling style reflects your thinking — make it crisp.</p>
                        </div>
                    `
                }
            ]
        },
    ]
};
