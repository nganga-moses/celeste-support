# To confirm before launch

Every article was drafted from the product repositories and harmoniclabs.io. These are the points I couldn't fully confirm, or that need a decision.

## Decided

- **Contact:** helloworld@harmoniclabs.io for now, on Getting help, Refunds, and Delete your account.
- **Refunds:** keep Claude's policy (non-refundable except under the Terms of Service, where the law requires it, or for fraud; 14-day prorated refunds in the EEA and UK). The Terms of Service must say the same.
- **Account email** can't be changed. Account deletion is by email request.
- **Trial restrictions** are published in full.
- **Founding Pass** and **tax and VAT** are left out of the Help Center.
- **Local API:** not documented. The platform quickstart and authentication pages are written for Celeste Engine, and the Help Center article "Use Celeste in your own code" is removed.
- **Engine CLI install command** is "provided with your Engine license" instead of a public URL.
- **Engine licensing** is per GPU. harmoniclabs.io now says the same.
- **Celeste Mica** accepts images.
- **Product information** is described only as "basic, anonymous product information".
- **Offline installation** is Enterprise only.
- **Macs:** Apple silicon only.
- **When a plan ends,** Celeste stops working and local work is kept.
- **Payments** go through Stripe's own pages. There's no Harmonic Labs billing website, and the Help Center doesn't promise emailed receipts.
- **The 24-hour cancellation tip** stays.
- **Model IDs:** always the full ID (`celeste-quartz`). The `celeste` alias is removed from the platform docs.
- **Celeste Embodied** stays at the level of the marketing page.
- **Role Packs** are switched on and off in **Settings → Knowledge Packs**, and connectors are disconnected in **Settings → Connectors**.
- **Offline time** is "about a week" on a trial and "about a month" on paid plans.
- **Engine hardware table** is removed; the deploy page says to talk to us about sizing.
- **API output** is plain text by default, as with OpenAI, with Knowledge Pack sources in `annotations`. The Celeste turn format is opt-in with `celeste_turn_v1`. This depends on the Engine fix in handout 44A; don't publish the platform site until that ships.
- **Tyko:** seven new articles drafted from the Tyko app (open a project, conversations, review changes, files/terminal/shortcuts, project memory, Handoffs and Insights, MCP servers).

## To check in the Tyko articles

- **Shortcuts on Windows and Linux** use the Windows key and the Super key, and the articles say so. Several clash with the operating system (Windows+E, Windows+B, Windows+N). Worth moving Tyko to Ctrl, and then updating the articles.
- **"Mutating Only"** is described as asking before commands that change things and running read-only commands, such as tests, without asking.
- **Insights can't be turned off.** There's a setting for background sweeps, but it isn't shown in Settings and the scheduler ignores it, so the article doesn't offer a way to turn sweeps off.
- **Website** updated: the Tyko demo tabs are now example tasks rather than modes, its buttons say Keep and Undo, and Engine is described as licensed per GPU.
- **Setting names that show internal terms.** "Enable CCR Tool Output Compression" and "Automatic BM25 Recall" appear in Tyko's Settings. The articles avoid naming them; consider renaming them in the app.

