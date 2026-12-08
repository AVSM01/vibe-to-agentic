# PRD: (product name)

> A spec you write before any agent writes code. Keep it short: one to two pages. If you can't fill a section in, that's the finding — answer it before building.

**Author:** (you) · **Date:** (YYYY-MM-DD) · **Status:** Draft | Agreed | Built

## 1. Problem

What hurts today, for whom, and how do they cope now? One paragraph, in the user's words if you can. No solutions yet.

## 2. Users

| Who | What they need to get done | How often |
|---|---|---|
| (primary user) | | |
| (secondary user, e.g. admin, staff) | | |

## 3. Should this app exist?

Answer honestly before building:

- Could a spreadsheet, a form, or an existing tool solve this well enough?
- Have you talked to at least three people who have this problem? What did they say?
- Who pays, and why would they pay for this instead of what they use now?
- What's the smallest version that would be worth using?

If the answers are weak, change the idea or stop here.

## 4. Scope (version 1)

The few things version 1 must do, each as a user story:

- As a (user), I can (action), so that (outcome).
- 
- 

## 5. Data model

The main things the app stores and how they relate. Name the fields that matter and which are required.

```ts
type Example = {
  id: string;
  // ...
};
```

## 6. Flows

The key journeys, step by step (a diagram helps):

```mermaid
graph LR
  A["Lands on page"] --> B["Signs up"] --> C["Does the main thing"] --> D["Sees the result"]
```

## 7. Edge cases

What happens when:

- the user is offline or the request fails?
- the list is empty? Has 10,000 items?
- two people edit the same thing at once?
- input is missing, too long, or malicious?
- the user isn't allowed to do it?

## 8. Success criteria

How you'll know version 1 works, in numbers you can check: (e.g. "a new user completes a booking in under 2 minutes", "5 paying customers in the first month", "page loads in under 2 seconds on a phone").

## 9. Out of scope

What version 1 deliberately won't do, so neither you nor the agent drifts into it.

- 
- 
