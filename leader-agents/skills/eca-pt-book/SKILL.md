---
name: eca-pt-book
description: "Personal training book review from the portal's Client Tracker: who is due to renew, clients who went quiet or never started, sessions about to expire unused, missing agreements, PT money owed, clients with no trainer, or one trainer's client list. Use for 'client tracker', 'PT clients', 'renewals', 'who is running out of sessions', 'how is a trainer's book'."
version: 1.0.0
author: Emerald City Athletics
metadata:
  hermes:
    tags: [ECA, personal-training, client-tracker, renewals, portal]
    related_skills: [eca-staff-coaching, eca-call-list, eca-morning-brief]
---

# ECA personal training book (Client Tracker)

The portal's Client Tracker is the list of personal training clients and where each one stands.
`eca_client_tracker` reads the same page the person opens in the portal. The team views are for
managers and their own clubs; a trainer uses `view` = "mine".

## When to use

"Check the client tracker", "who is due to renew?", "who has sessions about to expire?", "which
clients have gone quiet?", "how is <trainer>'s book?", "what PT money is owed?", "who has no
agreement on file?", "which clients have no trainer?".

## Steps

1. `eca_client_tracker` with `view` = "summary" (add `club_number` for one club). It returns the
   totals, each club's totals, a scorecard row per trainer and how long each list is
   (`list_sizes`). If `still_refreshing` is true, say the numbers are from `as_of` and are being
   rebuilt.
2. Pick the list that answers the question, with `club_number` and, for one trainer, `trainer`:
   - `view` = "renewals": current programs that hit a renewal trigger. `reason` says which (all
     sessions used, 70% reached, few sessions left, expiring soon). Clients who already signed their
     next package are counted in `renewed_ahead` and are not on the list: do not ask them again.
   - `view` = "alerts": one row per client, most urgent first. `alert_type`: lapsing_unused (paid
     sessions about to expire), gone_quiet (sessions left, none done in weeks), never_started
     (bought, none done), just_lapsed (expired recently with sessions left: a win-back).
     `alert_label` is the page's own wording: quote it.
   - `view` = "paper": programs with no usable signed agreement. `paper_reason` "unfiled" is the
     one to chase. "api_blocked" means the club filed it and it cannot be fetched: not a chase task.
   - `view` = "unassigned": PT clients no trainer can be named for.
3. One trainer's whole book: `view` = "trainer" with `trainer` (a name) and `club_number`.
   `view` = "trainers" lists the names if you are unsure of the spelling.
4. Lists return 50 rows unless you pass `limit` (up to 200). When `truncated` is true, say how many
   there are in all.

## Reading the numbers

- `at_risk` is the unused value on programs that expire within a week.
- `owed`, `recent_past_due` and `scheduled_future` are PT payments. A value of null means payment
  data is not available right now. Never show null as $0.
- `agreement_on_file` is what the signed agreement says (program, rate, sessions used and left).
  A row without it runs on ABC's roster figures: say so if the person is deciding on that row.
- `not_on_pt_report_yet` marks a client added from sales and the calendar because the PT report has
  not caught up to them.

## What to send

One sentence with the headline, then a card. For the summary, a table of the scorecard:

```json
{"eca":"table","title":"Columbia · PT book by trainer (as of Dec 7)",
 "columns":["Trainer","Clients","Alerts","Renewals due","At risk"],"align":["left","right","right","right","right"],
 "rows":[["Trainer name","18","3","4","$640"]]}
```

For a list of clients, a list card with the page's own reason as the badge:

```json
{"eca":"list","title":"Columbia · renewals due","summary":"14 programs · 5 already renewed ahead (not listed)",
 "items":[{"title":"Client name","detail":"Trainer name · PT 60 · 2 sessions left","meta":"Expires Dec 19",
           "badges":[{"text":"70% reached","tone":"warn"}]}]}
```

Example shapes only: every name and number must come from the tool.

## Rules that always apply

- Read-only. The `eca` tools only read; never try to change ECA data, and never call ECA web addresses directly.
- Start with `eca_whoami` if you have not this conversation: it gives the clubs this person may see and today's Pacific date (`today_pacific`). A refusal from a tool is final.
- Say the club and the dates for every number. All dates and times are Pacific (Seattle).
- Never invent, estimate or fill in a number. If a tool did not return it, say it is not available.
- The dashboard's "quota %" is projected: `projected_pct_of_quota` = projected full month ÷ quota. `mtd_pct_of_quota` is month to date ÷ quota. Name the one you quote.
- A schedule entry with nobody booked is an open slot, not an appointment. Say "26 slots, 4 booked".
- No member names in anything meant to be shared (files, reports, emails) unless the person asks for them. Names on screen in a call list for this person's own outreach are fine.
- Client names on screen for this person's own follow-up are fine. Leave them out of saved files,
  scheduled reports and drafts to other people unless the person asks; counts by trainer are always fine.
- The Client Tracker is not pay. Sessions and renewals here never tell you what a trainer is paid.
