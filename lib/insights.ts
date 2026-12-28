// Expert guides ("Insights") that answer what Odoo buyers search for before they pick a partner.
// Each guide renders at /insights/<slug> with Article, FAQPage and Breadcrumb structured data,
// is listed on /insights and in the sitemap, and links into the relevant service pages.
// No prices: Odoo licence pricing changes often, so guides explain what drives cost instead.

export type InsightSection = { h: string; p?: string[]; list?: string[]; after?: string[] };

export type Insight = {
  slug: string;
  title: string; // on-page H1
  seoTitle: string; // <title>, ~60 chars
  description: string; // meta description, ~155 chars
  keywords: string[];
  category: "Implementation" | "Recovery" | "Migration" | "Manufacturing" | "Accounting";
  published: string; // YYYY-MM-DD
  readMins: number;
  intro: string;
  takeaways: string[];
  sections: InsightSection[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

export const insights: Insight[] = [
  {
    slug: "odoo-implementation-guide",
    title: "Odoo Implementation: A Practical Guide for Growing Businesses in Canada and the USA",
    seoTitle: "Odoo Implementation Guide: Steps, Timeline & Cost Drivers",
    description:
      "How an Odoo implementation really works: the phases, realistic timelines, what drives cost, and how to choose an Odoo partner in Canada or the USA.",
    keywords: ["Odoo implementation", "Odoo implementation partner", "Odoo implementation cost", "Odoo implementation timeline", "Odoo partner Canada", "Odoo partner USA"],
    category: "Implementation",
    published: "2026-12-08",
    readMins: 9,
    intro:
      "Odoo can run almost every part of a growing business: sales, purchasing, inventory, manufacturing, accounting and more. Whether it actually does depends far less on the software than on how it is implemented. This guide explains how a good Odoo implementation is run, how long it takes, what drives the cost and how to choose a partner.",
    takeaways: [
      "Most failed projects fail in discovery, not in configuration.",
      "Configure first; customize only where it creates real value.",
      "Data migration and training deserve as much planning as the build.",
      "Scope, not user count, is the biggest driver of cost and timeline.",
    ],
    sections: [
      {
        h: "What an Odoo implementation actually involves",
        p: [
          "An implementation is not just installing apps. It is the work of mapping how your business runs today, deciding how it should run in Odoo, configuring the system to match, moving your data across and making sure your team can use it confidently from day one.",
          "A typical implementation for a growing business covers a core of Accounting, Sales, Purchase and Inventory, often with Manufacturing, CRM, eCommerce or Project added depending on the business.",
        ],
      },
      {
        h: "The phases of a well-run Odoo project",
        list: [
          "Discovery: workshops with the people who run each process, to document how work really flows today and where it breaks.",
          "Solution design: a signed-off blueprint showing how each process will run in Odoo, plus a data migration plan and a project roadmap.",
          "Configuration and build: Odoo is configured in short cycles, with working demos at the end of each so your team sees progress and gives feedback early.",
          "Data migration: customers, vendors, products, open orders and opening balances are cleaned, mapped, test-loaded and reconciled.",
          "Testing and training: your key users test real scenarios, and every role is trained on the workflows they will actually use.",
          "Go-live and hypercare: a planned cut-over, followed by close support while the team settles in.",
        ],
      },
      {
        h: "How long does an Odoo implementation take?",
        p: [
          "Timelines depend on scope far more than on company size. As a rough guide, a focused rollout of the core apps for a single company is often measured in weeks to a few months, while multi-company, multi-warehouse or manufacturing-heavy projects run longer and are best delivered in phases.",
          "The things that stretch timelines most are slow decisions, unclear ownership on the client side, poor-quality legacy data and scope that keeps growing after design is signed off. A good partner will flag these early.",
        ],
      },
      {
        h: "What drives the cost",
        p: ["Every serious Odoo partner prices against scope. The main cost drivers are:"],
        list: [
          "The number of business processes and apps in scope, not just the number of users.",
          "How far your processes differ from standard Odoo, and how much customization that requires.",
          "The volume and quality of the data to be migrated.",
          "Integrations with other systems such as e-commerce, shipping, banking or reporting tools.",
          "Training needs, number of locations and how much on-site support you want.",
        ],
        after: [
          "Odoo licence and hosting costs are separate from implementation services, and Odoo publishes its current pricing on its own website. Be wary of any quote that is not tied to a written scope.",
        ],
      },
      {
        h: "Configure first, customize carefully",
        p: [
          "Odoo covers a great deal out of the box. The most expensive mistake we see is customizing too early, before the team has understood what standard Odoo can do. Heavy custom code makes every future upgrade harder and more costly.",
          "Our rule is simple: configure first, and customize only where it creates clear business value. When custom development is needed, it should be specified in writing, built to Odoo standards and kept upgrade-friendly.",
        ],
      },
      {
        h: "How to choose an Odoo implementation partner",
        list: [
          "Ask how they run discovery, and who from their side will be in the room.",
          "Ask for a written scope before any build starts, and how changes to scope are handled.",
          "Ask to see real work in your industry, such as case studies or references.",
          "Check they are an official Odoo partner and that the people doing the work are experienced on the current Odoo version.",
          "Ask what happens after go-live: hypercare, support plans and who you will call.",
        ],
      },
    ],
    faqs: [
      { q: "How long does an Odoo implementation take?", a: "It depends mainly on scope. A focused rollout of the core apps for one company is often a matter of weeks to a few months; larger multi-company or manufacturing projects take longer and are best delivered in phases." },
      { q: "What does an Odoo implementation cost?", a: "Implementation services are priced against a written scope. The main drivers are the number of processes and apps, how much customization is needed, data migration and integrations. Odoo licence and hosting costs are separate." },
      { q: "Do I need an Odoo partner to implement Odoo?", a: "Very small, simple setups can be done in-house. Most growing businesses benefit from a partner because process design, data migration and training are where projects succeed or fail." },
      { q: "Can ERP Titans implement Odoo outside Calgary?", a: "Yes. We are headquartered in Calgary, Alberta and deliver Odoo implementations for businesses across Canada and the United States, with on-site work where a phase calls for it." },
    ],
    related: [
      { href: "/odoo-implementation", label: "Odoo implementation services" },
      { href: "/case-studies/top-tier-cannabis-brand", label: "Case study: full Odoo ERP for a cannabis brand" },
      { href: "/odoo-partner-canada", label: "Odoo partner in Canada" },
      { href: "/odoo-partner-usa", label: "Odoo partner in the USA" },
    ],
  },

  {
    slug: "fix-failed-odoo-implementation",
    title: "How to Recover a Failed or Stalled Odoo Implementation",
    seoTitle: "How to Fix a Failed Odoo Implementation | Recovery Guide",
    description:
      "Signs your Odoo project is failing, why Odoo implementations stall, and a step-by-step recovery plan to stabilize the system and deliver what was promised.",
    keywords: ["failed Odoo implementation", "Odoo rescue", "fix Odoo implementation", "Odoo recovery", "change Odoo partner", "Odoo project stalled"],
    category: "Recovery",
    published: "2026-12-08",
    readMins: 8,
    intro:
      "Many businesses go live on Odoo and then find the system is not delivering: people keep working in spreadsheets, stock never matches, month-end takes longer than before. The good news is that most of these projects can be recovered without starting over. This guide explains how.",
    takeaways: [
      "Most failing projects can be recovered without a full re-implementation.",
      "Start with a fixed-scope audit before committing to more work.",
      "Stabilize the critical issues first, then improve.",
      "Secure access to your code, database and hosting early.",
    ],
    sections: [
      {
        h: "Signs your Odoo implementation is in trouble",
        list: [
          "Your team still runs key processes in spreadsheets alongside Odoo.",
          "Inventory in Odoo does not match what is on the shelf.",
          "Month-end close takes longer than it did before Odoo.",
          "Reports cannot be trusted, so decisions are made on gut feel.",
          "Upgrades keep being postponed because custom code might break.",
          "Your current partner has become slow to respond, or has stopped responding.",
        ],
      },
      {
        h: "Why Odoo projects fail",
        p: [
          "In our experience, Odoo projects rarely fail because of Odoo itself. They fail because discovery was rushed, processes were never properly mapped, data was migrated without being cleaned, users were not trained on their real workflows, or the system was over-customized early on.",
          "Each of these leaves a different symptom, which is why a recovery has to start with diagnosis rather than more development.",
        ],
      },
      {
        h: "A step-by-step recovery plan",
        list: [
          "Secure access: make sure you have admin access to the database, the source code of any custom modules and the hosting environment.",
          "Run a fixed-scope audit: review configuration, custom code, data quality, integrations and how people actually use the system, then rank every issue by business impact.",
          "Stabilize first: fix blocking bugs, broken integrations and anything that puts financial data at risk.",
          "Reconfigure processes: realign Odoo with how the business should run, retire unnecessary customizations and clean up the data.",
          "Retrain the team: role-based training on the corrected workflows, so the spreadsheets can finally go.",
          "Finish and optimize: deliver the original scope, then improve reporting and automation.",
        ],
      },
      {
        h: "Should you switch Odoo partners?",
        p: [
          "If your current partner has gone quiet, cannot explain the problems or keeps adding custom code to fix configuration issues, a change is usually worth considering. Switching mid-project is common and manageable when it starts with an audit and a clear handover of access and documentation.",
        ],
      },
    ],
    faqs: [
      { q: "Can a failed Odoo implementation be fixed without starting over?", a: "Usually, yes. Most projects can be recovered by auditing what exists, stabilizing the critical issues, reconfiguring processes and retraining the team. A full re-implementation is rarely necessary." },
      { q: "How long does an Odoo recovery take?", a: "It depends on what the audit finds. The audit itself is short and fixed in scope; critical issues are stabilized first, and the remaining work is planned in phases you approve one at a time." },
      { q: "Can you take over from our current Odoo partner?", a: "Yes. We regularly take over projects mid-stream. We secure access to your code, database and hosting, audit what is there and plan a transition that keeps your business running." },
    ],
    related: [
      { href: "/odoo-rescue", label: "Odoo rescue and recovery services" },
      { href: "/odoo-support", label: "Odoo support and managed services" },
      { href: "/contact", label: "Book an ERP health audit" },
    ],
  },

  {
    slug: "quickbooks-to-odoo-migration",
    title: "QuickBooks to Odoo Migration: A Checklist for Canadian and US Businesses",
    seoTitle: "QuickBooks to Odoo Migration Checklist (Canada & USA)",
    description:
      "When to move from QuickBooks to Odoo, what data to migrate, how to handle GST/HST and US sales tax, and a step-by-step migration checklist.",
    keywords: ["QuickBooks to Odoo", "QuickBooks to Odoo migration", "migrate QuickBooks to Odoo", "Odoo migration Canada", "Odoo vs QuickBooks", "Odoo accounting migration"],
    category: "Migration",
    published: "2026-12-08",
    readMins: 8,
    intro:
      "QuickBooks is a great place to start. But as a business adds inventory, manufacturing, multiple locations or more people, accounting software alone stops being enough. This checklist covers when to move to Odoo and how to migrate without disrupting your books.",
    takeaways: [
      "Move when operations, not just accounting, have outgrown your tools.",
      "Clean your data before you migrate it, not after.",
      "Plan the cut-over around a period end.",
      "Set up tax correctly for each province or state from day one.",
    ],
    sections: [
      {
        h: "Signs it is time to move beyond QuickBooks",
        list: [
          "Inventory, purchasing or production are tracked in spreadsheets outside your accounting system.",
          "You run several tools that do not talk to each other, so data is re-keyed.",
          "You need real costing, margins by product or multi-warehouse stock.",
          "You are adding companies, locations or currencies.",
          "Month-end requires manual reconciliation between systems.",
        ],
      },
      {
        h: "What to migrate (and what to leave behind)",
        list: [
          "Chart of accounts, mapped to your Odoo fiscal localization.",
          "Customers and vendors, de-duplicated and with correct tax settings.",
          "Products and services, with units of measure and costs.",
          "Opening balances at the cut-over date, including receivables and payables.",
          "Open invoices, bills and purchase or sales orders.",
        ],
        after: [
          "Full transaction history is often better kept in the old system for reference than migrated line by line. Decide this deliberately with your accountant.",
        ],
      },
      {
        h: "Tax setup: Canada and the United States",
        p: [
          "In Canada, Odoo needs to be configured for GST, HST and provincial sales taxes such as PST and QST according to where you sell. In the United States, sales tax depends on nexus and varies by state and locality, so the tax setup has to match where you are registered to collect.",
          "Getting fiscal positions and tax mapping right before go-live avoids painful corrections later. Always confirm your tax obligations with your accountant.",
        ],
      },
      {
        h: "The migration checklist",
        list: [
          "Agree the cut-over date, ideally at a month or quarter end.",
          "Clean and de-duplicate customers, vendors and products.",
          "Map the chart of accounts and tax codes to Odoo.",
          "Run a test migration into a copy of Odoo and reconcile it.",
          "Train the team on the new workflows before go-live.",
          "Freeze entries in QuickBooks, load final balances and reconcile.",
          "Run both systems in parallel for one close if your accountant recommends it.",
        ],
      },
    ],
    faqs: [
      { q: "Can I migrate from QuickBooks to Odoo?", a: "Yes. Chart of accounts, customers, vendors, products, opening balances and open transactions can all be migrated. Full history is often kept in the old system for reference." },
      { q: "Does Odoo handle Canadian GST, HST and PST?", a: "Yes, when it is configured correctly. Taxes and fiscal positions are set up for the provinces you sell into, so invoices calculate the right tax automatically." },
      { q: "How long does a QuickBooks to Odoo migration take?", a: "The data migration itself is usually a small part of the project. The overall timeline depends on which Odoo apps you are adopting alongside accounting, such as inventory or manufacturing." },
    ],
    related: [
      { href: "/odoo-migration", label: "Odoo migration and upgrade services" },
      { href: "/insights/odoo-us-sales-tax", label: "Guide: US sales tax in Odoo, multi-state and AvaTax" },
      { href: "/odoo-implementation", label: "Odoo implementation services" },
      { href: "/odoo-partner-canada", label: "Odoo partner in Canada" },
    ],
  },

  {
    slug: "odoo-us-sales-tax",
    title: "US Sales Tax in Odoo: Multi-State Setup, Economic Nexus and AvaTax",
    seoTitle: "Odoo US Sales Tax: Multi-State Setup & AvaTax Guide",
    description:
      "How to set up US sales tax in Odoo: economic nexus, fiscal positions by state, when to use the AvaTax integration, exempt customers and what to test before go-live.",
    keywords: [
      "Odoo sales tax",
      "Odoo US sales tax",
      "Odoo multi-state sales tax",
      "Odoo AvaTax",
      "Odoo Avalara integration",
      "Odoo fiscal positions United States",
      "Odoo sales tax nexus",
    ],
    category: "Accounting",
    published: "2026-12-28",
    readMins: 8,
    intro:
      "Sales tax is one of the first things US businesses ask about when they move to Odoo, and one of the easiest to get wrong. There is no single national rate: each state sets its own rules, many cities and counties add their own, and where you have to collect depends on where you have nexus. This guide explains how Odoo handles US sales tax, when the built-in setup is enough, when an automated tax engine makes sense, and what to check before go-live.",
    takeaways: [
      "Start with a nexus review: Odoo can only collect the tax you tell it you owe.",
      "A few states with simple rules can be handled with Odoo taxes and fiscal positions.",
      "Selling into many states or local jurisdictions usually calls for the AvaTax integration.",
      "Test real orders for each state, exempt customers and refunds before go-live.",
    ],
    sections: [
      {
        h: "Why US sales tax is harder than it looks",
        p: [
          "In the United States, sales tax is set by states and, in many states, by counties, cities and special districts as well. Rules also differ on what is taxable: the same product can be taxable in one state and exempt in another, and shipping charges are treated differently from state to state.",
          "Since the 2018 Supreme Court decision in South Dakota v. Wayfair, states can require out-of-state sellers to collect sales tax once their sales into the state pass an economic threshold, even with no physical presence there. Every state that has a statewide sales tax now has economic nexus rules, and many also have marketplace facilitator rules that shift collection to the marketplace for sales made through it. A growing manufacturer or distributor can therefore owe sales tax in states where it has no office or warehouse.",
        ],
      },
      {
        h: "Step one: know where you have nexus",
        p: [
          "Odoo calculates the tax you configure; it does not decide where you are required to collect. Before any setup, list the states where you have physical presence (offices, warehouses, staff, inventory held by a third party) and the states where your sales may have passed an economic threshold.",
          "That list is a tax and legal question, so we work from the answer your accountant or tax adviser gives, and we design the Odoo setup so new states can be added cleanly as you grow.",
        ],
      },
      {
        h: "Option 1: Odoo taxes and fiscal positions",
        p: [
          "For a business that collects in only a few states with straightforward rules, Odoo's standard tools can be enough. Each state tax is created as a tax in Odoo, and fiscal positions map the default tax to the right state tax based on the customer's delivery address. With automatic detection turned on, Odoo picks the fiscal position from the customer's country and state, and where needed a zip code range, so sales orders and invoices calculate the right tax without the salesperson choosing it.",
        ],
        list: [
          "One tax per jurisdiction you collect in, posting to the right sales tax payable account.",
          "One fiscal position per state, set to apply automatically, ordered so specific positions are checked before the general one.",
          "An exempt fiscal position for resale and other exempt customers, applied on their contact.",
          "Product-level tax settings for items that are treated differently, such as non-taxable goods.",
        ],
        after: [
          "The limit of this approach is maintenance: local rates change and your team has to keep every tax up to date by hand. Once you collect in many states, or in states with many local rates, it stops being practical.",
        ],
      },
      {
        h: "Option 2: automated rates with the AvaTax integration",
        p: [
          "Odoo integrates with Avalara's AvaTax service for companies in the United States and Canada. Instead of maintaining rates yourself, Odoo sends the transaction to AvaTax, which returns the tax for the exact address down to state, county and city level, and Odoo applies it on the sales order and invoice.",
        ],
        list: [
          "An AvaTax fiscal position, set to apply automatically for the states where you collect.",
          "AvaTax tax categories on product categories or products, so taxability follows what you actually sell.",
          "Customer address validation, so the rate is calculated for the right location.",
          "Exemption codes synchronized from AvaTax and set on exempt customers.",
          "Committed transactions in AvaTax, so the records used for your returns match what was invoiced in Odoo.",
        ],
        after: [
          "Filing and remitting returns is not done inside Odoo. It is handled in Avalara's own services or by your accountant, from the transactions Odoo has recorded. Avalara's plans and pricing are set by Avalara and Odoo, so check the current options with them.",
        ],
      },
      {
        h: "Which approach fits your business",
        list: [
          "A handful of states, mostly one rate per state and a simple product range: Odoo fiscal positions are usually enough.",
          "Many states, home-rule states with local rates, or a mixed product range with different taxability: the AvaTax integration usually saves time and reduces errors.",
          "Sales through Shopify, Amazon or other channels: decide which system calculates tax for each channel, and make sure Odoo does not charge it a second time.",
          "Selling into both the US and Canada: plan US sales tax and Canadian GST, HST and PST together, with separate fiscal positions and accounts.",
        ],
      },
      {
        h: "What to test before go-live",
        list: [
          "A sample order shipped to every state where you collect, compared with the expected result.",
          "A customer with a resale or exemption certificate, to confirm no tax is charged.",
          "Taxable and non-taxable products on the same order, and shipping charges.",
          "Credit notes and refunds, so tax is reversed correctly.",
          "Orders from eCommerce and point of sale, not just from the back office.",
          "The sales tax payable report, reconciled with what your accountant needs for each return.",
        ],
      },
    ],
    faqs: [
      { q: "Does Odoo calculate US sales tax automatically?", a: "Yes. With taxes and fiscal positions set to apply automatically, Odoo picks the right state tax from the customer's address. For exact rates across many states and local jurisdictions, Odoo integrates with Avalara's AvaTax service." },
      { q: "Do I need AvaTax with Odoo?", a: "Not always. A business collecting in a few states with simple rules can manage with Odoo's own taxes and fiscal positions. Selling into many states, or into states with many local rates, is where an automated tax engine usually pays off." },
      { q: "Does Odoo file my sales tax returns?", a: "No. Odoo records the tax charged on every invoice and gives you the reports to prepare returns. Filing and payment are done through your tax provider's services or by your accountant." },
      { q: "Can Odoo handle tax-exempt and resale customers?", a: "Yes. Exempt customers are given an exempt fiscal position or, with AvaTax, an exemption code, so their orders are calculated without tax." },
      { q: "Can ERP Titans set up sales tax for US businesses?", a: "Yes. We configure Odoo sales tax for businesses across the United States, working from your accountant's nexus advice, and we review existing setups as part of an Odoo health check." },
    ],
    related: [
      { href: "/odoo-implementation", label: "Odoo implementation services" },
      { href: "/odoo-integration", label: "Odoo integration services" },
      { href: "/odoo-partner-usa", label: "Odoo partner in the USA" },
      { href: "/insights/quickbooks-to-odoo-migration", label: "Guide: QuickBooks to Odoo migration" },
    ],
  },

  {
    slug: "odoo-for-manufacturing",
    title: "Odoo for Manufacturing: Yield, Wastage and Real Product Cost",
    seoTitle: "Odoo for Manufacturing: MRP, Yield & Product Costing",
    description:
      "How Odoo Manufacturing helps small and mid-sized manufacturers track batch yield, scrap and wastage, standard vs actual cost and product profitability.",
    keywords: ["Odoo manufacturing", "Odoo MRP", "Odoo for food manufacturing", "Odoo batch yield", "Odoo product costing", "manufacturing ERP Canada"],
    category: "Manufacturing",
    published: "2026-12-08",
    readMins: 7,
    intro:
      "For many manufacturers, profit is decided on the production floor: how much good product each batch yields, how much material is lost and what each product really costs to make. Here is how Odoo makes those numbers visible, and what to get right when you set it up.",
    takeaways: [
      "Yield and losses should be recorded per batch, not just in total.",
      "Scrap needs a reason, captured where it happens.",
      "Compare standard and actual cost to see where margin leaks.",
      "Manufacturing, inventory and accounting must share the same data.",
    ],
    sections: [
      {
        h: "Why manufacturers outgrow spreadsheets",
        p: [
          "When production, inventory and finance each keep their own records, nobody can easily answer basic questions: how much did that batch actually give us, where did the rest of the material go, and is this product costing what we think it does? Odoo connects those records so the answers come from the same transactions.",
        ],
      },
      {
        h: "Batch yield and wastage in Odoo",
        list: [
          "Bills of materials define planned inputs and expected output for each product.",
          "Manufacturing orders record what was actually consumed and produced, batch by batch.",
          "Scrap and wastage are recorded at the step where they happen, with a reason.",
          "Lots and serial numbers link every finished unit back to its inputs for traceability.",
        ],
      },
      {
        h: "Standard vs actual cost and product profitability",
        p: [
          "Odoo can value products at standard, average or FIFO cost. With material, labour and overhead flowing into each manufacturing order, finance can compare standard and actual cost and see what is driving the difference.",
          "When those actual costs meet selling prices, product-wise profitability shows which lines carry the business and which need a price or process review.",
        ],
      },
      {
        h: "What to get right during setup",
        list: [
          "Accurate bills of materials and routings, built with the people on the floor.",
          "A costing method agreed with your accountant before go-live.",
          "Simple ways for operators to record output and scrap, such as tablets on the line.",
          "Clear reason codes for scrap so variances lead to action.",
        ],
      },
    ],
    faqs: [
      { q: "Is Odoo good for small and mid-sized manufacturers?", a: "Yes. Odoo Manufacturing covers bills of materials, work orders, quality checks, scrap, lots and costing, and works on the same data as inventory and accounting." },
      { q: "Can Odoo track batch yield and wastage?", a: "Yes. Manufacturing orders record planned and actual consumption and output per batch, and scrap is recorded where it happens, so yield and losses are visible batch by batch." },
      { q: "Can Odoo compare standard and actual cost?", a: "Yes. With costing configured, material, labour and overhead roll into each manufacturing order so you can compare actual cost with standard cost." },
    ],
    related: [
      { href: "/case-studies/herbal-products-manufacturer", label: "Case study: herbal products manufacturer" },
      { href: "/industries/manufacturing", label: "Manufacturing ERP" },
      { href: "/odoo-implementation", label: "Odoo implementation services" },
    ],
  },
];
