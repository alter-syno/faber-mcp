---
name: faber-meeting
description: Use for meeting agendas, minutes from notes or transcripts, decisions, and action items with owners and due dates.
---

# Faber Meeting

Read `references/rules.md` first.

## Ask
Title, date, attendees, notes or transcript (a file path in local mode).

## Agenda
Table: topic, goal (decide / discuss / inform), owner, minutes. Times must fit the slot.

## Minutes
1. Header: title, date, time, venue, present, absent
2. Decisions
3. Action items: action, owner, due date, status
4. Discussion, briefly, by topic
5. Open questions and next meeting

A decision needs clear agreement in the source; otherwise list it as open. A suggestion is not an action item until someone takes it. Missing owner or date: `[TO BE CONFIRMED]`. Unclear transcript: quote it and ask. Use `format_meeting_minutes` if available.

## Optional apps
If connected, offer: calendar (title, time, attendees), notes or transcripts, task tracker (action items). Follow the connected-apps rule in `references/rules.md`.
