---
title: "Trying to break AG Studio: edge cases in a dashboard builder"
description: "AG Studio 4.0 under awkward data: duplicate keys, time zones, a failing backend, live updates and AI tools. What held up and what misleads."
date: "2026-12-30T14:44:51+01:00"
slug: "breaking-ag-studio-edge-cases"
tags: ["javascript","webdev","dataviz","testing"]
ogImage: ./og.png
---

AG Studio is a dashboard builder from the makers of AG Grid. You install it from npm, give it your data, and your users drag charts together inside your app. The demo looks great, as demos do.

A dashboard has one job, though: the numbers must be right, or it must be obvious that they aren't. So this is a test of version 4.0 with awkward data. Where a total could be calculated separately, I compared it with my own.

## Where the engine is smarter than it has to be

Start with an old trap. Add 0.1 ten times in JavaScript and you get 0.9999999999999999. Studio returns exactly 1. Add 1e16, then 1, then subtract 1e16, and JavaScript gives 0 while Studio gives 1. It clearly doesn't just add numbers in a loop.

Next, two fact tables. One customer has two orders worth 150 and three refunds worth 18. Join both tables through the customer in the naive way and the rows multiply. Studio reported 150 and 18.

Ratios are right too. The test defined margin as (revenue - cost) / revenue, with one category that had no revenue at all. That row showed N/A, and the total row showed the margin of all rows together (40%) instead of adding up the percentages.

Live data surprised me most. The table had 100,000 rows and got 300 transactions with 50 changed rows each, sent over about five seconds. The page stayed close to 60 frames per second, and at the end all six group totals matched. When one row in a transaction had an unknown key, the whole transaction was rejected and nothing leaked into the table.

## One duplicate row doubles a customer's revenue

Now the join everyone has: orders on one side, customers on the other. In this test one customer was in the customers table twice.

![A table with revenue per city. Gdynia shows 300.00 although its orders add up to 150.00, and nothing on the page signals a problem.](/blog-img/breaking-ag-studio-edge-cases/doubled-revenue.png)

Gdynia went from 150 to 300. The total grew as well. Studio noticed, and wrote a precise message to the browser console. The person looking at the dashboard sees a normal table.

This is how a SQL join behaves, and the docs warn about it. There is also a switch. With `fanout: { execute: 'prevent' }` in the data options, the table shows ERR instead of a wrong number. I would turn it on in every project.

## Defaults that mislead

Drop Month and Revenue on a line chart and the months come out ordered by revenue, from best to worst. The line can only fall.

![Two line charts of the same data. On the left the months are ordered from best to worst and the line falls steadily. On the right they are in calendar order and the line goes up and down.](/blog-img/breaking-ag-studio-edge-cases/months-before-and-after.png)

Choosing Ascending in the menu next to the date fixes it. But the user has to notice first.

The formula editor has a similar trap. It's a good editor: it colours the syntax and says things like "Operator is missing an operand" while you type. The same margin formula went in without complaints. Then it went onto a table.

![A table with a new measure for margin. The rows show 0 and 1 and the total shows 0, because the values are rounded to whole numbers.](/blog-img/breaking-ag-studio-edge-cases/margin-shown-as-zero.png)

The margins are 17.5% and 50%, with 40.7% in total. The table shows 0, 1 and 0, because a new measure is formatted as a whole number. Choosing Percentage on the Format tab fixes it, if the user knows to look there.

## Dates, the usual suspects

- A date given as text, such as "2024-01-01", landed in January for a browser in Warsaw and in New York. The same day given as a JavaScript `Date` at midnight UTC landed in December 2023 in New York. Text is the safe choice. A `Date` at local midnight also works, because Studio reads the day in the browser's time zone.
- 30 December 2024 went into week 1 of 2025, as the ISO calendar says it should.
- "2024-02-30" was accepted without a word and got its own day in the results. "31.12.2024" became blank.
- One text value in a number column stopped the query on that column, with a clear error. If your database driver sends decimals as text, there is an option called `numericStrings`.

Sorting has a small gap for Polish readers. Names starting with Ć and Ł were mixed in with C and L, even in a browser set to Polish.

## When the backend fails

For data that doesn't fit in the browser you write your own engine. A minimal one, with grouping and simple filters, took about 30 lines, and it's a nice way to see what Studio asks for. Queries arrive in batches: one click on a filter sent its queries together, so your backend can answer them in one request.

With a slow first answer and a fast second one, a careless dashboard ends up showing the wrong filter. Studio ignored the late answer.

An error during a refresh went less well. When the engine returned an error for each query, the chart and the table kept the old numbers with no sign that they were old, and the filter list went empty. On a first load, the same error shows ERR in the table. After the backend came back, the filter was gone, probably because its list had come back empty, and the total jumped from 10 to 70. Rejecting the whole call cleared the widgets instead, which is at least honest. Studio passes these errors to an `onErrorRaised` callback, so use it to tell people what happened.

## The AI tools get the chart right

Studio has tools that let an AI agent build dashboards. You can call them without any model, which is how they were tested here.

They reject nonsense in a useful way. Ask for a field called `t.date` and the answer is: "Field 't.date' does not exist in the schema. Did you mean: t.d, t.c, t.v?" A sum of text is refused, with a list of what is allowed. One thing slipped through: a second widget placed exactly on top of the first was accepted, with only a console warning.

And here is my favourite result. The monthly line chart built through these tools came out in calendar order. Dragging Revenue in the editor stored a sort by revenue, and the AI commands stored none.

No real model was connected, so I can't say how good the finished dashboards are.

## Extending it, and speed

A custom widget that shows one big number needed a small class and a short definition, and it followed the filters on the page without extra code. Drilling from years into months worked with a click, and a pivot table by category and year matched my own totals.

For speed, a page with one chart, one table and one filter was loaded in headless Chrome, in view mode, three times per size on a laptop with an Intel i7-12700H.

| Rows | First table data visible | Table updated after filter |
| --- | --- | --- |
| 1,000 | 2.3 to 3.3 s | 0.3 to 0.4 s |
| 100,000 | 2.5 to 2.9 s | 0.4 to 0.6 s |
| 1,000,000 | 3.8 to 5.6 s | 0.8 to 1.4 s |

Loading the script (about 2.2 MB after gzip) and the data comes on top. A chart with 20,000 categories blocked the page for 0.1 to 0.5 seconds, depending on the run. Opening and closing a dashboard 24 times didn't leak memory: it settled after the first dozen.

## My checklist before giving it to users

1. Set `fanout` to prevent, and check your keys for duplicates.
2. Send dates as text in the form 2024-01-31.
3. Ship ready-made time charts, or show users how to sort them.
4. Define ratios such as margin in code with a percentage format, or show users the Format tab.
5. Listen to `onErrorRaised` and show data errors on the page.

## Would I use it?

Yes, for a business app whose data fits in the browser. The hard part, the calculations, is done well. What needs work is how it talks to people when something is off, and that is easier to fix than a bad engine.

There is no public price. The site says "Subscription with tailored pricing", with a 45-day trial and no free edition, so plan a call with sales.

Sources: [AG Studio](https://www.ag-grid.com/studio/), [data model and fan-out](https://www.ag-grid.com/studio/javascript/data-model/), [live data](https://www.ag-grid.com/studio/javascript/live-data/), [custom engines](https://www.ag-grid.com/studio/javascript/server-side-data-implementation/), [AI tools](https://www.ag-grid.com/studio/javascript/ai-tools/), [pricing](https://www.ag-grid.com/studio/license-pricing/).
