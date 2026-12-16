# Calculations and limits

- **Asset values:** The recorded confirmed value is used except that EPF and FD assets with an interest rate receive an illustrative daily-compounded estimate since their last update. Recoverable values apply the selected recovery percentage.
- **Currency:** All aggregate amounts use the current manual FX rates. Historical FX is not tracked in the MVP.
- **Runway:** Selected runway funds divided by monthly expenses. Bank accounts and mutual funds with “liquid” or “arbitrage” in their names are included by default; users can override each asset. Income, future growth, taxes, inflation and one-off spending are not modeled.
- **Income target:** The sum of entered monthly expenses, expressed as a take-home income target; income taxes, additional savings and irregular costs are not modeled. Comparing this figure to recorded income is a budget comparison, not proof of retirement readiness.
- **Monthly balance:** Income minus expenses and recurring investments, when income has been entered.
- **Recurring entries:** Monthly schedules with a start date generate estimated due occurrences. The user selects and corrects occurrences before recording them. These confirmations do not change asset values or the investment ledger. Existing values are used as proposals, not evidence of historical payments.
- **XIRR:** Dough does not display XIRR because incomplete cash flows can make a portfolio-level number misleading. The app can record dated investment and withdrawal entries per asset, without altering its balance. A single historical XIRR does not uniquely determine updated lifetime XIRR, and future projections should use explicitly chosen assumptions. A CAS importer and a verified return-since-start flow are future work.

These figures are planning aids; they do not determine whether someone can retire or guarantee future results. Returns, inflation, taxes, longevity, and access restrictions can materially alter outcomes.
