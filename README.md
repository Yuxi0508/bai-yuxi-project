# UW–Green Bay Campus Food Guide

Author: Yuxi Bai  
Theme: Campus food guide with a bill splitter.  
Live website: https://yuxi0508.github.io/bai-yuxi-project/

To use the Bill Splitter, enter the bill including tax and the number of people, select a tip, and click Calculate.

## Requirement Checklist

| ID | File and location |
| --- | --- |
| H1 | Both HTML files: HTML5 structure, language, charset, unique title, stylesheet, header, nav, main and footer. |
| H2 | Both HTML files: one h1, ordered heading levels, paragraphs, strong and a list. |
| H3 | Both HTML files: abbr and q elements. |
| H4 | Both HTML files: navigation between pages and descriptive external links. |
| H5 | Both HTML files: two images with alt text, figure and figcaption. |
| H6 | index.html: audio with controls in “Food Photos and Audio.” |
| H7 | tool.html: bill and people inputs, tip select, matching labels and Calculate button; no form. |
| H8 | screenshots/index-html.jpg and screenshots/tool-html.jpg: HTML validation with zero errors. |
| C1 | css/styles.css: all styles are external; no inline styles. |
| C2 | css/styles.css: body, .small-text, nav a, :hover and :focus-visible selectors. |
| C3 | css/styles.css: universal border-box reset, margin and padding. |
| C4 | css/styles.css: background colors and border-radius. |
| C5 | css/styles.css: rem font sizes, main max-width and image max-width: 100%. |
| C6 | css/styles.css: nav uses Flexbox; readable text and contrasting colors. |
| C7 | screenshots/css.jpg: CSS validation with zero errors. |
| J1 | js/script.js: const, let and descriptive camelCase names; no var. |
| J2 | calculateBill(): .value and Number(); calculateTotal() and showResults(): arithmetic operators. |
| J3 | calculateBill(): invalid-input checks; showResults(): tip-dependent message. |
| J4 | showResults(): for loop creates one result per person. |
| J5 | Four functions; calculateTotal(billCents, tipPercent) takes parameters and returns a value. |
| D1 | js/script.js: getElementById() and Calculate button click listener. |
| D2 | showResults(): createElement(), append() and textContent. |
| D3 | calculateBill(): on-page error messages and classList changes. |
| D4 | Browser console: no errors during valid and invalid input checks. |

## Sources and Credits

- images/bagel-coffee.jpg: hiven zhu, [Pexels photo](https://www.pexels.com/photo/bagels-and-a-cup-of-coffee-on-a-table-20031869/), [Pexels License](https://www.pexels.com/license/). Reduced resolution.
- images/pizza.jpg: Giona Mason, [Pexels photo](https://www.pexels.com/photo/plates-of-pizza-19260948/), [Pexels License](https://www.pexels.com/license/). Reduced resolution.
- media/restaurant-ambience.ogg: stephan, [Restaurant Ambience on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Restaurant_ambience.ogg). Public domain; unchanged.
- Dining information: [UWGB directory](https://www.uwgb.edu/union/about/maps-building-directory/), [meal options](https://www.uwgb.edu/dining/green-bay/meal-plans/), [dining hours](https://www.uwgb.edu/union/about/hours/) and [merchant directory](https://www.uwgb.edu/union/id-services/).
- No external code, libraries or templates were copied or adapted.

## Reflection

The hardest problem was making the rounded shares add up to the total. The calculation uses integer cents and distributes leftover cents to the first people in the list. The [MDN Loops skill test](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Test_your_skills/Loops) is the most relevant practice for creating each person's result. Separate functions make the calculation and output easier to follow.
