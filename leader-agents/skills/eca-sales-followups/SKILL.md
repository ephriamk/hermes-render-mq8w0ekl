---
name: eca-sales-followups
description: "Follow-up by salesperson from the portal's Sales Tracker, Guest Tracker and Temp Tracker: new members whose 1st workout is not booked, guests who came in and have not joined, referrals who have not come in, guests on a temp pass that ends this week or who are not using it. Use for 'sales tracker', 'guest tracker', 'temp tracker', 'who needs follow-up', 'how is <salesperson> following up'."
version: 1.0.0
author: Emerald City Athletics
metadata:
  hermes:
    tags: [ECA, sales, guests, temp-pass, trackers, portal]
    related_skills: [eca-call-list, eca-staff-coaching, eca-morning-brief]
---

# ECA sales follow-ups (Sales, Guest and Temp trackers)

Three portal pages follow people a salesperson owns. Each tool reads the same page the person opens
in the portal. The team views are for managers and their own clubs; a salesperson uses `view` = "mine".

| Question | Tool |
|---|---|
| New members: is their 1st workout booked, done or missed? | `eca_sales_tracker` |
| Guests and referrals: who joined, who came in and has not, who has not come in? | `eca_guest_tracker` |
| Guests on a temp pass: who is active, ending this week, not using it? | `eca_temp_tracker` |

These are follow-up lists. The official guest count, deals and Closing % are on the dashboard
(`eca_club_dashboard`); a salesperson's production is on Stats (`eca_staff_stats`). If a tracker and
the dashboard differ, say which one you used.

## Steps

1. Start with `view` = "summary" (add `club_number` for one club; `month` as YYYY-MM for the Sales
   and Guest trackers, which default to this month). You get one card per salesperson.
   - Sales Tracker: `not_booked` is the action item; `show_pct` = 1st workouts completed ÷ deals.
   - Guest Tracker: `showed` = came in, no sale yet (the one to close); `to_work` = a referral who has
     not come in; `close_pct` = joined ÷ came in.
   - Temp Tracker: it is not a month. It shows passes running now plus recently ended ones.
     `per_club` carries `needs_attention`: `expiring_soon` (ends in under a week) and `unowned`
     (the GymSales salesperson is not on the sales roster: reassign in GymSales).
2. The people behind one salesperson's numbers: `view` = "seller" with `seller` (a name) and
   `club_number`. `view` = "sellers" lists the names.
3. Every guest on one club's temp board: `eca_temp_tracker` with `view` = "club", `club_number`
   and, if wanted, `status` (active, joined, expired).
4. When `truncated` is true, say how many there are in all.

## What to send

One sentence with the headline, then a table of the salespeople, worst follow-up first:

```json
{"eca":"table","title":"Ballinger · new members and 1st workouts (Dec 1 to 7)",
 "columns":["Salesperson","Deals","Done","Booked","Missed","Not booked"],
 "rows":[["Salesperson name","9","3","2","1",{"badge":"3","tone":"bad"}]]}
```

For the people to contact, a list card with the status as the badge. Example shape only: every
name and number must come from the tools.

## Rules that always apply

- Read-only. The `eca` tools only read; never try to change ECA data, and never call ECA web addresses directly.
- Start with `eca_whoami` if you have not this conversation: it gives the clubs this person may see and today's Pacific date (`today_pacific`). A refusal from a tool is final.
- Say the club and the dates for every number. All dates and times are Pacific (Seattle).
- Never invent, estimate or fill in a number. If a tool did not return it, say it is not available.
- The dashboard's "quota %" is projected: `projected_pct_of_quota` = projected full month ÷ quota. `mtd_pct_of_quota` is month to date ÷ quota. Name the one you quote.
- A schedule entry with nobody booked is an open slot, not an appointment. Say "26 slots, 4 booked".
- No member names in anything meant to be shared (files, reports, emails) unless the person asks for them. Names on screen in a call list for this person's own outreach are fine.
- Names on screen for this person's own follow-up are fine. Leave them out of saved files,
  scheduled reports and drafts to other people unless the person asks; counts by salesperson are always fine.
- The trackers only read. Texting a member, adding a note or changing a pass is done on the portal page.
