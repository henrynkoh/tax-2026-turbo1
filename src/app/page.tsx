import { NavSidebar } from "@/components/NavSidebar";
import { GitHubLink } from "@/components/GitHubLink";
import { MobileSectionNav } from "@/components/MobileSectionNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50/40">
      <header className="border-b border-violet-200/60 bg-white/80 px-6 py-8 shadow-sm backdrop-blur-sm">
        <div className="mx-auto max-w-5xl">
          <h1 className="bg-gradient-to-r from-violet-700 to-indigo-700 bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
            Filing Your 2025 Tax Return in 2026
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Curriculum for startup solo entrepreneurs — TurboTax Online (not desktop). Key concepts, step-by-step by category, and a concise how-to from the video.
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">Deadline: April 15, 2026</span>
            <span>Extension to Oct 15 possible. Aligned with transcript + current IRS/TurboTax guidance.</span>
          </p>
        </div>
      </header>

      <MobileSectionNav />

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-8">
        <aside className="sticky top-6 hidden lg:block">
          <NavSidebar />
        </aside>
        <main className="min-w-0 flex-1">
        {/* Category 1: Getting started & account */}
        <section id="getting-started" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            1. Getting started & account
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">TurboTax online vs desktop</td>
                  <td className="px-4 py-3">This guide is for the <strong>online</strong> platform only. Desktop has a different flow.</td>
                  <td className="px-4 py-3">Go to TurboTax main page → Sign in or create account (first-time: phone + email).</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">“Bones” of your return</td>
                  <td className="px-4 py-3">TurboTax asks general questions first (maximize deductions, donated, had a job, dependents, home, investments) to build the structure. You can add specifics later.</td>
                  <td className="px-4 py-3">Answer “Do any of these apply?” honestly; use the (?) for explanations. Continue once done.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Comfort level & upgrade nudge</td>
                  <td className="px-4 py-3">TurboTax asks how comfortable you are (on your own / want expert help / hand off). They will repeatedly suggest upgrading; you can start free and upgrade only if your situation requires it.</td>
                  <td className="px-4 py-3">Choose “comfortable on my own” to follow the DIY path; you can switch to expert help later if needed.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">How you filed last year</td>
                  <td className="px-4 py-3">Your answer (not filed / someone else / desktop TurboTax / by mail or online/software) determines whether TurboTax can help import prior-year data to avoid re-entering everything.</td>
                  <td className="px-4 py-3">Select the option that matches you (e.g. “online using software”) so import options are offered where available.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 2: Personal & household info */}
        <section id="personal-household" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            2. Personal & household information
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Personal details review</td>
                  <td className="px-4 py-3">Returning users see a summary (name, DOB, phone, address). You must confirm or update so the return is correct.</td>
                  <td className="px-4 py-3">Review the first summary screen; confirm “yes” or update any field, then continue.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Other situations (armed forces, state, etc.)</td>
                  <td className="px-4 py-3">TurboTax asks: US armed forces (current/former), state of residence on Dec 31, 2025, and other situations. Saying “yes” triggers extra questions and possibly extra forms.</td>
                  <td className="px-4 py-3">Answer only what applies. If you made money in more than one state, you may need multiple state returns (most states require a return).</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Dependents (children & adults)</td>
                  <td className="px-4 py-3">Dependents affect credits (e.g. Child Tax Credit, dependent care). You enter name, DOB, SSN, address, and answer residency/custody questions. Joint custody or special situations require accurate answers.</td>
                  <td className="px-4 py-3">Add each child or adult dependent; answer “lived with you,” “all in US,” custody/agreement, and “less common” situations (adopted, disabled, etc.). Don’t copy someone else’s answers—match your situation.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Child Tax Credit (2025)</td>
                  <td className="px-4 py-3">Up to <strong>$2,200 per qualifying child</strong> for 2025 (up from prior year). It’s a credit against tax, not a direct payment; eligibility depends on income and qualifying child rules.</td>
                  <td className="px-4 py-3">After dependents are entered, TurboTax will show if the child qualifies and the credit amount. Expand and double-check info; add another child/dependent if needed.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 3: Income */}
        <section id="income" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            3. Income
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">W-2 (employment)</td>
                  <td className="px-4 py-3">W-2 reports wages, withholding, and benefits. Boxes 1–14 map to specific line items; Box 12 codes (e.g. DD = employer health, 401(k) deferrals) and Box 13 checkboxes matter for accuracy.</td>
                  <td className="px-4 py-3">Confirm or add employer (returning: “still work here” / “don’t”). Enter EIN (Box b). Prefer import (employer portal, upload, or photo) if available; otherwise type in yourself. Match each box to your W-2 exactly.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">W-2 review (boxes 3, 4, 7)</td>
                  <td className="px-4 py-3">TurboTax may ask you to confirm Social Security wages (3), SS tax withheld (4), and Medicare wages (7). Errors can trigger “refund from employer” messages and may require a corrected W-2.</td>
                  <td className="px-4 py-3">Compare the amounts on screen to your W-2; correct if wrong. If TurboTax says too much was withheld, you may need a corrected W-2 from the employer.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Other W-2 situations</td>
                  <td className="px-4 py-3">Overtime, tips not reported, paid family leave, corrected W-2, religious employment, etc. Each “yes” leads to more questions.</td>
                  <td className="px-4 py-3">Answer only what applies. Complete any follow-up screens for the items you selected.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Other income (1099s, etc.)</td>
                  <td className="px-4 py-3">Interest (1099-INT), self-employment (1099-NEC/MISC), dividends, crypto (reportable on 1040), etc. You generally get a form (mail/email) for each type.</td>
                  <td className="px-4 py-3">Use the income section to add each type (e.g. 1099-INT, 1099-NEC). Search in TurboTax if unsure which form. Enter data from the form you received.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Refund check-in</td>
                  <td className="px-4 py-3">After income, TurboTax shows an estimated refund and may break down how it was calculated. This will change as you add deductions, credits, and state info.</td>
                  <td className="px-4 py-3">Review the number and explanation; continue. You can revisit later as the refund estimate updates.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 4: Deductions */}
        <section id="deductions" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            4. Deductions (standard vs itemized)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Standard deduction</td>
                  <td className="px-4 py-3">A fixed amount that reduces taxable income (e.g. ~$26K for some filing statuses). For many, it’s larger than itemizing, so TurboTax often recommends it.</td>
                  <td className="px-4 py-3">Choose “maximize with deductions” to let TurboTax compare; often it will recommend standard. You can still choose to itemize if you prefer.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Itemized deductions</td>
                  <td className="px-4 py-3">Individual items (charity, mortgage interest, state/local taxes up to cap, etc.). Only beneficial if total exceeds the standard deduction. SALT cap is higher for some under recent law (e.g. up to $40K for certain earners).</td>
                  <td className="px-4 py-3">If you answer the itemizing questions and itemizing doesn’t beat the standard, TurboTax will say “standard deduction saves you the most” and you continue with standard.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Charitable donations</td>
                  <td className="px-4 py-3">Cash and non-cash (e.g. Goodwill). Keep receipts with date, description, and value (fair market value for items). Needed for both itemizing and some other benefits.</td>
                  <td className="px-4 py-3">Say “yes” to donations; enter organization (e.g. Goodwill), type (e.g. clothing, household), date, and value. Add multiple entries if needed.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Mortgage interest & real estate taxes</td>
                  <td className="px-4 py-3">Common itemized items. TurboTax may already have your biggest deduction from prior data and tell you that you don’t need to enter more.</td>
                  <td className="px-4 py-3">If prompted, enter only if needed; otherwise “take me back” when TurboTax says you don’t need to enter.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Personal property taxes</td>
                  <td className="px-4 py-3">Taxes on motor homes, mobile homes, planes, boats. Only relevant if you paid them in 2025.</td>
                  <td className="px-4 py-3">Answer yes only if applicable; enter amounts. Otherwise no.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 5: Credits */}
        <section id="credits" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            5. Tax credits
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Child Tax Credit (CTC)</td>
                  <td className="px-4 py-3">Up to $2,200 per qualifying child (2025). Can include Additional Child Tax Credit (ACTC) for refundable portion. Valid SSN required for the child.</td>
                  <td className="px-4 py-3">Review dependent credits section; answer “uncommon situations” (IRS notice, ACTC, etc.) and claim what applies. Confirm qualification and amount.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Dependent care credit</td>
                  <td className="px-4 py-3">For daycare/care costs for children under 13 (or disabled dependents) so you can work. Limits (e.g. $3K for one, $6K for two+); max credit amounts apply. Provider ID (SSN or EIN) required.</td>
                  <td className="px-4 py-3">If you paid for care, enter total expenses and provider info (SSN or EIN). Add another dependent if applicable.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Earned Income Tax Credit (EITC)</td>
                  <td className="px-4 py-3">Refundable credit for low-to-moderate earners. Amount depends on filing status, number of children, and earned income. Living in US 6+ months and other rules apply.</td>
                  <td className="px-4 py-3">Answer eligibility questions (e.g. lived in US more than 6 months) and uncommon situations. TurboTax will show if you qualify and the amount (e.g. reduced if income is above max-credit level).</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Education (1098-T, American Opportunity, etc.)</td>
                  <td className="px-4 py-3">Tuition, fees, books; 1098-T from school. Scholarships/grants affect eligibility. Optional vs required books/materials may be treated differently. First-year and enrollment status matter.</td>
                  <td className="px-4 py-3">Enter 1098-T (upload/photo/type). Add scholarships/grants and answer GI/veteran, prior-year 1098-T, and other aid. Enter required and optional books/materials. Add another student if needed; answer form 8862 if IRS required it.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Retirement savings (Saver’s Credit)</td>
                  <td className="px-4 py-3">Credit for IRA/401(k) contributions for eligible taxpayers. TurboTax may remind you to look for it in deductions/credits if you indicated retirement savings on your W-2.</td>
                  <td className="px-4 py-3">If prompted, confirm full-time student status and other eligibility; TurboTax will apply the credit if you qualify.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 6: Less common situations */}
        <section id="less-common" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            6. Less common situations & final checks
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Foreign accounts / crypto</td>
                  <td className="px-4 py-3">Foreign bank accounts, trusts, or financial assets must be reported (FBAR/8938 may apply). Crypto and digital assets are reportable on the 1040; you may receive 1099-DA.</td>
                  <td className="px-4 py-3">Answer “Do you own/control foreign accounts or crypto?” honestly. If yes, complete the follow-up questions and forms TurboTax provides.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Health insurance (1095-A)</td>
                  <td className="px-4 py-3">Marketplace (Healthcare.gov) coverage: Form 1095-A. If you or a dependent was enrolled or auto-enrolled and not officially canceled, you may need to enter it.</td>
                  <td className="px-4 py-3">Answer whether you have or expect 1095-A or had marketplace enrollment; enter data when prompted.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Uncommon situations list</td>
                  <td className="px-4 py-3">Bad debt, apply refund to next year, household employee (nanny), $3 presidential campaign designation, farmer/fishing income averaging, etc. Each can add steps or forms.</td>
                  <td className="px-4 py-3">Go through “uncommon situations”; answer only what applies. Use “see all” if you need to find a specific situation.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Review & fix details</td>
                  <td className="px-4 py-3">TurboTax surfaces items that need review (incomplete or inconsistent). Fixing them is required before filing.</td>
                  <td className="px-4 py-3">Open each “detail to review”; correct or complete as needed, then continue to the final screens.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Category 7: State & file */}
        <section id="state-file" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            7. State return, payment & filing
          </h2>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Concept</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">What it means</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">Step / action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">State taxes</td>
                  <td className="px-4 py-3">Federal data flows into state; you only complete state-specific questions and confirm info. Not all states have income tax; multi-state income means multiple state returns.</td>
                  <td className="px-4 py-3">Go through state section (e.g. Minnesota); answer and enter state-specific items; review when done. Add another state if you had income in more than one.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Filing together & fees</td>
                  <td className="px-4 py-3">You can file federal only or federal + state(s). TurboTax may charge extra for federal if filed without state, and typically ~$39 per state return. Paying with refund often adds a fee (e.g. ~$40) because they wait for the IRS to pay you.</td>
                  <td className="px-4 py-3">Choose “file together” or “federal only” as you prefer. Note total (e.g. Deluxe + one state + refund pay = subtotal + fee). Add more states if needed; “Done with state” when finished.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Final check & upgrade</td>
                  <td className="px-4 py-3">TurboTax runs a final check and may suggest expert review. You can decline and proceed to pay and file.</td>
                  <td className="px-4 py-3">Resolve any final review issues; decline expert review if you’re comfortable; proceed to “Finish and file.”</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Pay & get receipt</td>
                  <td className="px-4 py-3">Pay with refund (subtotal + fee) or credit/debit (no extra fee). Keep a receipt (screenshot or save) for your records.</td>
                  <td className="px-4 py-3">Complete payment; save/screenshot receipt and store it (cloud, computer, or phone) for future reference.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Download & transmit</td>
                  <td className="px-4 py-3">Download a copy of your returns before transmitting. Transmit online when possible (faster, tracked); otherwise TurboTax will tell you where to mail and what to include.</td>
                  <td className="px-4 py-3">Download and save your return copies. Transmit to IRS (and state if applicable). Track refund on TurboTax and/or IRS (and state) websites; state tracking is separate from federal.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* How-to summary from video */}
        <section id="how-to" className="mb-12 scroll-mt-24 rounded-2xl border-2 border-amber-300 bg-amber-50/90 px-6 py-8 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-amber-900 border-b border-amber-400 pb-2">
            How to do it — summary from the video
          </h2>
          <p className="mb-4 text-sm text-stone-600">
            Condensed step-by-step from the TurboTax online walkthrough (2025 return filed in 2026). Use this as a follow-along checklist.
          </p>
          <ol className="list-decimal space-y-3 pl-5 text-sm text-stone-700">
            <li><strong>Start:</strong> Go to TurboTax main page → Sign in or create account (phone + email for new users).</li>
            <li><strong>Build the bones:</strong> Answer “Do any of these apply?” (maximize deductions, donated, had a job, dependents, own home, investments). Use (?) for help. Click Continue.</li>
            <li><strong>Comfort & product:</strong> Choose how comfortable you are (e.g. on your own). Start for free; upgrade only if your situation requires it.</li>
            <li><strong>Last year:</strong> Say how you filed last year so TurboTax can offer import (e.g. “online using software”) → Continue filing (or Start filing if new).</li>
            <li><strong>Personal info:</strong> Confirm or update name, DOB, phone, address on the summary. Then answer: armed forces, state of residence Dec 31, 2025, other situations. Say if you had income in other states.</li>
            <li><strong>Dependents:</strong> Confirm or add children/adult dependents. For each: name, DOB, SSN, address; lived with you, all in US, custody/agreement, nights in your home, only you claiming; less common (adopted, disabled, etc.). Continue → confirm Child Tax Credit qualification.</li>
            <li><strong>Income:</strong> Add/confirm W-2(s): employer, EIN (Box b). Prefer import; else upload/photo/type. Enter boxes 1–14 (Box 12 codes, Box 13 checkboxes, state wage/tax if applicable). Review boxes 3, 4, 7. Answer other situations (overtime, tips, etc.). Add any other income (1099-INT, 1099-NEC, etc.) from the income list.</li>
            <li><strong>Refund check-in:</strong> Review estimated refund and explanation; continue. Skip or accept upgrade prompts as you prefer.</li>
            <li><strong>Deductions:</strong> Choose to maximize deductions (TurboTax may recommend standard). If you itemize, enter charity (org, type, date, value), mortgage/real estate if needed, personal property tax if applicable. If standard is best, TurboTax will say so and you continue.</li>
            <li><strong>Credits:</strong> Answer health (1095-A), then go through suggested tax breaks: dependent care (expenses + provider ID), Child Tax Credit review, EITC eligibility, donations, education (1098-T, scholarships, books), retirement saver’s if applicable. Resolve any “uncommon” questions for each.</li>
            <li><strong>Uncommon situations:</strong> Answer bad debt, apply refund to next year, household employee, $3 presidential fund, and “see all” if needed. Keep going.</li>
            <li><strong>Review:</strong> Fix every “detail to review” (missing or incorrect info). Then see final federal refund estimate and state section.</li>
            <li><strong>State:</strong> Complete state questions and confirm data; add another state if needed. Review state return. “Done with state” when finished.</li>
            <li><strong>Final check:</strong> Run “check your return”; fix any issues. Decline or accept expert review. Proceed to “Finish and file.”</li>
            <li><strong>Pay:</strong> Review order. Choose pay with refund (subtotal + fee) or credit/debit (no fee). Pay → save receipt (screenshot/save somewhere safe).</li>
            <li><strong>Download & file:</strong> Download copies of your returns and save them. Transmit online to IRS (and state) when possible; otherwise follow mail instructions. Track refund on TurboTax and IRS (and state) sites.</li>
          </ol>
        </section>

        {/* Share / distribute — Instagram, Threads, Blogger, Naver Blog, Tistory, WordPress, newsletter, email */}
        <section id="share-republish" className="mb-12 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-violet-900 border-b border-violet-200 pb-2">
            Share or republish this curriculum
          </h2>
          <p className="mb-4 text-sm text-stone-600">
            Use this page across your channels. Link to this URL or adapt the content for each platform.
          </p>
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100">
                  <th className="px-4 py-3 font-semibold text-stone-800">Channel</th>
                  <th className="px-4 py-3 font-semibold text-stone-800">How to use it</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Instagram</td>
                  <td className="px-4 py-3">Post the link in bio or stories; use carousels for each category (one concept per slide) or a single “link in bio” post pointing here.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Threads</td>
                  <td className="px-4 py-3">Start a thread: first post = title + link to this page; follow with one post per curriculum section or per step of the how-to summary.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Blogger</td>
                  <td className="px-4 py-3">New post: paste the “How to do it” list and one table per category, or embed / link to this page with a short intro paragraph.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Naver Blog</td>
                  <td className="px-4 py-3">Publish a post with the same structure: intro + link, then tables or summary steps. Use Naver’s table or formatting to keep categories clear.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Tistory</td>
                  <td className="px-4 py-3">Write a full post with the curriculum tables and how-to list, or a short summary + “read full curriculum here” link to this page.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">WordPress</td>
                  <td className="px-4 py-3">New page or post: paste content or embed (iframe) this page. Use blocks for tables and numbered list for the how-to summary.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Newsletter</td>
                  <td className="px-4 py-3">One edition: subject line + short intro, then “Full curriculum: [link].” Optionally include the 16-step how-to list in the body so readers can scan without leaving email.</td>
                </tr>
                <tr className="border-b border-stone-100">
                  <td className="px-4 py-3 font-medium">Email</td>
                  <td className="px-4 py-3">Forward this page link, or send a short message with the link and one-line summary (“2025 tax return in 2026 — curriculum for solo entrepreneurs”). Use mailto: to let people share via their email client.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        </main>
      </div>

      <footer className="border-t border-violet-200/60 bg-white/80 px-6 py-6 text-center text-sm text-slate-500 backdrop-blur-sm">
        For detailed IRS changes and state-specific rules, check official IRS and state resources and TurboTax guidance. This curriculum is for education only and does not replace professional tax advice.
      </footer>

      <GitHubLink />
    </div>
  );
}
