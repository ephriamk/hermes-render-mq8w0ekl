---
name: eca-postdates
description: "Postdates still to collect, from the portal's Postdates tracker: what is due this week, what is past due, what is left for the month, for one club or every club the person manages. Use for 'postdates', 'post dates', 'what is left to collect', 'past due payments', 'who owes a postdate'."
version: 1.0.0
author: Emerald City Athletics
metadata:
  hermes:
    tags: [ECA, postdates, collections, personal-training, portal]
    related_skills: [eca-morning-brief, eca-weekly-club-report]
---

# ECA postdates to collect

A postdate is a payment a member agreed to make on a later date. `eca_postdates` reads the portal's
Postdates page: one row per charge, credited to the club that sold it.

## Steps

1. `eca_postdates` with `club_number` (leave it out for every club the person manages). The default
   `view` "attention" is everything still to come plus what came due recently and was never collected.
2. Read `totals` first: `still_due`, `due_this_week` (a count), `past_due_count` and
   `past_due_value`, `upcoming_count` and `upcoming_value`. They cover every matching charge, not
   only the rows returned.
3. Narrow when asked: `view` = "past_due" or "upcoming"; `month` = YYYY-MM for charges due in one
   month; `search` for one member; `include_collected` = true to see what was already collected.
4. Rows return 60 unless you pass `limit` (up to 300). `total_rows` is the full count.

## Reading a row

- `expected_pre_tax` is the amount before tax. `collected` is what has come in; `collected_source`
  says whether a sale matched it or someone marked it by hand.
- `days_until_due` below zero means past due by that many days.
- `flagged` rows carry `flag_reason`, typed by staff. `reconciliation_hold` means the agreement's
  schedule does not add up to its total: mention it, do not drop the row.
- A collected postdate counts on the dashboard as a sale on the day it was paid.

## What to send

One sentence with still due and past due, then a KPI card of the totals and, if asked who, a list
card sorted by due date with "Past due 6 days" or "Due Dec 12" as the badge. Example shapes only:
every name and number must come from the tool.

## Rules that always apply

- Read-only. The `eca` tools only read; never try to change ECA data, and never call ECA web addresses directly.
- Start with `eca_whoami` if you have not this conversation: it gives the clubs this person may see and today's Pacific date (`today_pacific`). A refusal from a tool is final.
- Say the club and the dates for every number. All dates and times are Pacific (Seattle).
- Never invent, estimate or fill in a number. If a tool did not return it, say it is not available.
- The dashboard's "quota %" is projected: `projected_pct_of_quota` = projected full month ÷ quota. `mtd_pct_of_quota` is month to date ÷ quota. Name the one you quote.
- A schedule entry with nobody booked is an open slot, not an appointment. Say "26 slots, 4 booked".
- No member names in anything meant to be shared (files, reports, emails) unless the person asks for them. Names on screen in a call list for this person's own outreach are fine.
- Marking a postdate collected or cancelled is done on the portal's Postdates page, never here.
