# Lean Recomp Tracker — Mega Product & Feature Guide

## 0. Purpose of this document

This document is the complete product specification for a small, free, personal fitness/nutrition app focused on one outcome:

> **Become leaner while maintaining or increasing muscle and gym performance.**

It combines:
- the useful ideas extracted from the two provided YouTube transcripts,
- the feature plan we discussed,
- the second GPT model's proposed plan,
- the decisions about which features are essential vs optional,
- and the user's additional requirement to log body-composition parameters over time.

This is intentionally a **product/use-case guide**, not a coding tutorial. It is written so another AI coding assistant can use it as the product source of truth.

---

# 1. Product concept

## Working names

Possible names:
- LeanLog
- LeanTrack
- Recomp
- Cut & Build
- Body Recomp OS
- Project 65

Recommended working name:

> **LeanLog**

The app should feel like a **personal operating system for getting leaner and stronger**, not a social fitness platform.

---

# 2. Core problem the app solves

The user does not need another generic calorie tracker.

The app should answer:

### Every day

1. Am I roughly on target for calories?
2. Am I getting enough protein?
3. Did I train properly?
4. Did I get enough movement?
5. Did I recover reasonably?

### Every 1–2 weeks

6. Is my body actually becoming leaner?
7. Am I maintaining or improving gym performance?
8. Is my current plan working?
9. If it is not working, is the problem:
   - poor adherence,
   - insufficient data,
   - recovery,
   - or an actual need to adjust the plan?

The central philosophy is:

> **Do not react to one day's number. Look at trends and behavior together.**

---

# 3. User profile / starting baseline

Initial personal profile:

| Parameter | Current value | App treatment |
|---|---:|---|
| Age | 24 | Core profile |
| Sex | Male | Core profile |
| Height | 165 cm | Core profile |
| Weight | 70 kg | Core baseline + daily/regular trend |
| Estimated body fat | 26.0% | Optional trend |
| Visceral fat | 9.5 | Optional trend |
| Subcutaneous fat | 18% | Optional trend |
| Body age | 38 | Non-actionable; do not use for decisions |
| BMI | 25.7 | Auto-calculated/reference |
| BMR | 1,589 kcal | Reference only, not calorie target |
| Muscle mass | 31.2% | Optional trend |
| Waist | Not yet entered | **Important missing measurement** |

## Important interpretation rule

Consumer body-composition scales produce estimates. The app must never treat:
- body fat,
- muscle mass,
- visceral fat,
- subcutaneous fat,
- body age

as laboratory-grade measurements.

The app should prioritize:

1. waist trend,
2. weight trend,
3. strength trend,
4. progress photos,
5. calorie adherence,
6. protein adherence,
7. training adherence,
8. activity,
9. recovery.

---

# 4. Primary success definition

The app's main success condition is:

> **Waist decreasing + strength maintained/improving + weight trending down slowly or remaining reasonably stable = good progress.**

This is better than:

> "Lose as much scale weight as possible."

A useful progress pattern:

### Excellent

- waist ↓
- strength → or ↑
- weight ↓ slowly or stable

### Potentially too aggressive

- weight ↓ quickly
- waist ↓
- strength ↓ significantly
- energy/sleep ↓

### Possible lack of progress

- waist →/↑
- weight →/↑
- adherence is good

### Insufficient data

- poor calorie logging
- poor weight logging
- inconsistent training
- inconsistent measurements

The app should not make strong conclusions when data quality is poor.

---

# 5. Core app philosophy

## Principle 1 — Consistency beats perfection

A user does not need a perfect day.

The app should focus on weekly adherence.

Do not create guilt around one missed meal, workout, or step target.

---

## Principle 2 — Do not automatically change calories

The app should not say:

> "You did not lose weight today. Eat 150 fewer calories."

Instead, it should ask:

- Was intake actually tracked?
- Is the weight trend changing?
- Is waist changing?
- Is training performance changing?
- Has enough time passed?
- Is recovery acceptable?

Only then should it suggest reviewing the plan.

---

## Principle 3 — Don't overvalue body-fat percentage

The user's body-fat scale reading is useful as an optional trend.

It is not the primary progress metric.

---

## Principle 4 — Training is more than workout attendance

The app should record:

- exercise,
- weight,
- reps,
- sets,
- RIR,
- optional form/pain notes.

The useful training signal is whether performance is improving over time.

---

## Principle 5 — The app should be boring but useful

Avoid features that make the product impressive but do not improve the user's actual behavior.

---

# 6. MVP feature map

The recommended core version contains these areas:

1. **Today Dashboard**
2. **Food / Nutrition Logger**
3. **Saved Foods**
4. **Saved Meal Templates**
5. **Protein Gap**
6. **Workout Logger**
7. **RIR Tracking**
8. **Progressive Overload Suggestions**
9. **Daily Steps**
10. **Sleep**
11. **Body Check-in**
12. **Weight Trend**
13. **Waist Trend**
14. **Progress Photos**
15. **Body Composition History**
16. **Weekly/14-Day Review**
17. **Simple Decision Engine**
18. **Adherence Tracking**

Everything else should be optional.

---

# 7. Feature 1 — Today Dashboard

## Purpose

Answer:

> **"What do I need to do today?"**

This is the most important screen.

Example:

```text
TODAY

Calories
1,850 / 2,100 kcal

Protein
132 / 150 g

Steps
6,420 / 8,000

Sleep
7.2 / 8 h

Workout
Push — Completed

Plan adherence
5 / 6 targets

----------------------------

NEXT ACTION

You need ~18 g protein.

You have ~250 kcal available.

[View protein options]
```

## Dashboard components

### Calories
Show:
- consumed
- target
- remaining

### Protein
Show:
- consumed
- target
- remaining

### Steps
Show:
- current
- target

### Sleep
Show:
- previous night's duration
- target
- optionally 7-day average

### Workout
Show:
- today's workout
- completed/not completed
- quick start button

### One Next Action

This is important.

Do not overwhelm the user.

Examples:

> "You need ~25g protein today."

> "You have 2,100 steps remaining."

> "Today's workout is Pull."

> "You have not logged your morning weight."

> "Your last bench session improved by 2 reps."

The app should prioritize one useful action.

---

# 8. Feature 2 — Food Logger

## Purpose

Track calorie and protein intake without requiring a huge commercial food database.

## Core use case

User taps:

> Add Food

Selects:
- saved food,
- recent food,
- meal template,
- or custom food.

Enters:
- grams,
- serving,
- pieces,
- cups,
- etc.

The app calculates:
- calories,
- protein,
- optionally carbs,
- optionally fat,
- optionally fiber.

---

## Example

Saved food:

```text
Soy chunks
50 g dry
~170 kcal
~25 g protein
```

User enters:

```text
100 g
```

App calculates approximately:

```text
340 kcal
50 g protein
```

---

# 9. Food database strategy

Do NOT build a massive food database initially.

For personal use, create a personal database containing foods the user actually eats.

Potential categories:

### Protein sources

- soy chunks
- tofu
- paneer
- low-fat curd
- hung curd
- milk
- protein shake
- dal
- rajma
- chana
- sprouts
- besan
- sattu

### Carbohydrate sources

- rice
- roti
- phulka
- oats
- potatoes
- poha
- bread

### Vegetables

Common vegetables the user eats.

### Fats

- cooking oil
- ghee
- peanuts
- nuts
- seeds

---

# 10. Important food-tracking rule — cooking oil

Cooking oil must be a separately loggable item.

Example:

```text
Lunch

Soy chunks       50 g
Phulka            2
Curd            150 g
Oil               1 tsp
Vegetables      200 g
```

This matters because cooking oils, ghee, butter, nuts, sauces and small snacks can contribute substantial calories.

---

# 11. Saved Foods

Each food should contain:

```text
Name
Brand (optional)
Serving unit
Base quantity
Calories
Protein
Carbs
Fat
Fiber (optional)
Source
Favorite
```

Source examples:

- package label
- personal recipe
- verified reference
- manual estimate

For packaged products, allow the user to enter the nutrition label directly.

---

# 12. Saved Meal Templates

This is a high-value convenience feature.

Instead of logging ten ingredients repeatedly, create:

> **Saved Meal**

Example:

### Soy Bhurji Lunch

```text
Soy chunks       50 g dry
Phulka             1
Low-fat curd     150 g
Oil                1 tsp
Cucumber         150 g
Tomato           100 g
```

One tap logs the entire meal.

Other examples:

- Rajma + phulka
- Moong dal chilla
- Sprouts chaat
- Curd raita
- Paneer bhurji
- Sattu drink
- Mixed dal dinner
- Morning protein shake

---

# 13. Repeat Yesterday

Very useful for a personal app.

Button:

> **Repeat Yesterday**

It should copy yesterday's meals into today's draft.

User can then edit quantities.

This reduces repetitive data entry.

---

# 14. Morning shake automation

If the user's regular morning shake remains part of their routine, allow an optional:

> **Auto-add daily item**

Example:

```text
Morning shake
205.92 kcal
24.295 g protein
```

The user can disable it on days it is not consumed.

Important:

Auto-add should be a convenience feature, not silently add food that was not consumed.

---

# 15. Protein Gap Calculator

## Purpose

Answer:

> "How much protein do I still need today?"

Formula:

```text
protein_remaining =
protein_target - protein_consumed
```

Example:

```text
Protein target:     115 g
Protein consumed:    86 g

Remaining:           29 g
```

Also show calories remaining.

```text
Calories remaining: 420 kcal
Protein remaining:   29 g
```

---

# 16. Protein food suggestions

Keep this simple.

Rank personal foods by:

> **Protein per 100 kcal**

Formula:

```text
protein_efficiency =
protein_grams / calories * 100
```

Example:

| Food | Protein | Calories | Protein / 100 kcal |
|---|---:|---:|---:|
| Soy chunks | 25g | 170 | 14.7g |
| Hung curd | 20g | 150 | 13.3g |
| Tofu | 18g | 150 | 12g |
| Dal | 12g | 220 | 5.5g |
| Peanuts | 8g | 170 | 4.7g |

The exact nutrition values should come from the user's entered labels/recipes.

The app should not imply that lower protein efficiency means a food is unhealthy.

It simply means:

> "Less convenient for closing a protein gap during a calorie-controlled phase."

---

# 17. Feature 3 — Workout Logger

## Purpose

Track actual resistance training progress.

Basic structure:

```text
Workout
  ↓
Exercise
  ↓
Set
  ↓
Weight + Reps + RIR
```

Example:

```text
Push Day

Bench Press

Set 1
60 kg × 9
RIR 2

Set 2
60 kg × 8
RIR 1

Set 3
60 kg × 8
RIR 1
```

---

# 18. RIR tracking

RIR = Reps In Reserve.

Keep it simple:

```text
0 = no additional rep possible
1 = approximately one rep left
2 = approximately two reps left
3 = approximately three reps left
3+ = more than three
```

The app should NOT force failure.

Useful guidance:

- compounds often around 1–3 RIR
- isolation movements may sometimes approach failure if form remains controlled

RIR is primarily a tracking tool.

---

# 19. Workout history

For every exercise, show previous performance.

Example:

```text
Bench Press

Previous:
60 × 8
60 × 8
60 × 7

Today:
60 × 9
60 × 8
60 × 8

Result:
+2 total reps
```

This makes progress visible immediately.

---

# 20. Progressive Overload

This should be one of the strongest features.

Use a simple double-progression system.

Example configuration:

```text
Exercise:
Lat Pulldown

Rep range:
8–12

Working sets:
3
```

Rule:

```text
If all working sets reach the upper rep target
AND RIR is approximately 1–2 or easier
AND form was acceptable:

    recommend increasing load next session.

Otherwise:

    keep the same load
    aim to add reps.
```

Example:

### Case 1

```text
40 kg × 8
40 kg × 8
40 kg × 7
```

Suggestion:

> Keep 40 kg. Aim for 8, 8, 8.

### Case 2

```text
40 kg × 12
40 kg × 12
40 kg × 12
RIR 2
```

Suggestion:

> Increase load next session.

### Case 3

```text
50 kg × 8
50 kg × 7
50 kg × 5
Poor form
```

Suggestion:

> Keep/reduce load and review form. Do not increase weight.

---

# 21. Exercise settings

Each exercise can optionally have:

```text
Exercise name
Primary muscle
Secondary muscle
Rep range
Target sets
Default RIR
Load increment
Notes
```

Examples:

```text
Bench Press
Muscle: Chest
Rep range: 8–12
Sets: 3
Load increment: 2.5 kg
```

---

# 22. Workout split

The second transcript suggests common structures:

### 3 days

Full body

### 4 days

Upper / Lower

### 5 days

Upper / Lower / Push / Pull / Legs

The user's current sheet uses a six-day pattern:

```text
Monday / Thursday
Chest + Triceps

Tuesday / Friday
Back + Biceps

Wednesday / Saturday
Legs + Shoulders

Sunday
Rest / walking / recovery
```

The app should allow this as a customizable schedule.

Do not hard-code one split.

---

# 23. Muscle-volume tracking

## Optional but useful

If each exercise is mapped to a muscle group, calculate weekly hard sets.

Define a hard set for app purposes as a working set around approximately RIR 0–3.

Example:

```text
Weekly Volume

Chest       10 sets
Back        12 sets
Quads        8 sets
Hamstrings   7 sets
Shoulders    9 sets
Biceps       8 sets
Triceps      8 sets
```

Use broad starting ranges such as approximately 8–16 hard sets/week as a configurable reference.

Do NOT say:

> "You must do exactly 12 sets."

Instead:

> "This is a practical starting range. Your response and recovery matter."

---

# 24. Feature 4 — Steps

Simple.

```text
Steps

6,420 / 8,000
```

Allow:
- manual entry,
- optional future phone integration.

Do NOT calculate exact calories burned from steps.

Use steps as:
- movement target,
- consistency metric,
- activity trend.

A practical initial target can be around 8,000, then adjusted based on baseline and sustainability.

---

# 25. Feature 5 — Sleep

Keep extremely simple.

Daily:

```text
Sleep:
7h 20m
```

Dashboard:

```text
7-day average:
7h 12m
```

Optional:

```text
Sleep quality:
1–5
```

Do not build:
- sleep stages,
- REM analysis,
- wearable algorithms,
- sleep coaching.

The purpose is simply to identify poor recovery patterns.

---

# 26. Feature 6 — Body Check-in

This is the user's additional requested feature.

Create a dedicated:

> **Body Check-in**

screen.

---

## Baseline fields

```text
Date
Weight
Waist
Body fat %
Muscle mass %
Visceral fat
Subcutaneous fat %
BMI
BMR
Body age
Notes
```

But separate calculated vs measured/scale-provided values.

### User-entered

- weight
- waist
- body fat estimate
- muscle mass estimate
- visceral fat
- subcutaneous fat
- notes

### Calculated

- BMI
- weight trend
- waist-to-height ratio
- change from baseline

### Reference

- BMR

### Non-actionable

- body age

---

# 27. Body parameter frequency

Do NOT require every parameter every day.

Recommended:

## Daily or frequent

### Weight

Preferably morning under similar conditions.

---

## Weekly

### Waist

Measure consistently, e.g. at the navel, relaxed, after a normal exhale.

---

## Every 1–4 weeks

Optional:

- body fat %
- muscle mass %
- visceral fat
- subcutaneous fat

The exact frequency can depend on how often the user's scale is used.

---

# 28. Body parameter history

Show a simple table:

```text
Date       Weight   Waist   BF%   Muscle   Visceral
---------------------------------------------------
Sep 06     70.0     88.0    26.0  31.2     9.5
Sep 13     69.6     87.4    25.7  31.4     9.3
Sep 20     69.2     86.8    25.4  31.6     9.1
```

Again, body-composition readings should be labelled estimates.

---

# 29. Waist-to-height ratio

Optional calculated metric.

Formula:

```text
waist_to_height_ratio =
waist_cm / height_cm
```

At 165 cm height, the app can calculate this whenever waist is entered.

Do not turn it into a scary health score.

Just display it as a reference/trend.

---

# 30. BMI

Auto-calculate:

```text
BMI =
weight_kg / (height_m²)
```

For the user's current values:

```text
70 / (1.65 × 1.65)
≈ 25.7
```

BMI should be informational.

It should not be the main success metric for this app.

---

# 31. BMR

The user's current scale estimate is:

```text
1,589 kcal
```

Store/display it as:

> Estimated BMR

Do NOT use:

```text
BMR = calorie target
```

BMR is not maintenance calories.

The app should separately have:

> Estimated maintenance / starting calorie target

and eventually:

> Observed maintenance estimate

based on actual intake and weight trend.

---

# 32. Body-fat percentage

Store:

```text
Body fat %
```

Example:

```text
26.0%
```

Label:

> Estimated body fat

Avoid claims like:

> "You lost exactly 1.4% body fat."

Instead:

> "Your recorded body-fat estimate has trended downward."

---

# 33. Muscle mass

Store:

```text
Muscle mass %
```

Example:

```text
31.2%
```

Treat as secondary.

Primary muscle-retention evidence:

- strength
- training performance
- body measurements
- photos

---

# 34. Visceral fat

Store:

```text
Visceral fat:
9.5
```

Use for historical display only.

Do not automatically change calories based on it.

Do not diagnose health conditions.

---

# 35. Subcutaneous fat

Store:

```text
18%
```

Again:

- optional,
- trend only,
- not used as the primary decision metric.

---

# 36. Body age

Do not use it for decisions.

Possible display:

```text
Body age
38

ⓘ Scale-generated estimate.
Not used to evaluate progress.
```

Or hide it completely.

---

# 37. Progress photos

Optional but strongly recommended.

Store:

- front
- side
- back

For each photo record:

```text
Date
View
Local image reference
Notes
```

Encourage consistent:

- lighting,
- distance,
- pose,
- clothing,
- time of day.

Comparison screen:

```text
Week 1     Week 5

Front       Front
Side        Side
Back        Back
```

This is more useful than trying to estimate body fat from a photograph.

---

# 38. Feature 7 — Progress Dashboard

This is the outcome screen.

Example:

```text
PROGRESS

Starting
Weight       70.0 kg
Waist        88.0 cm
BF estimate  26.0%

Current
Weight       68.8 kg
Waist        85.8 cm
BF estimate  24.9%

Gym strength
↑

Protein adherence
92%

Training adherence
96%

Steps
94%
```

---

# 39. Weight trend

Never make today's weight the primary progress signal.

Use:

> **7-day average**

Formula:

```text
7-day average =
sum of last 7 morning weights / number of valid measurements
```

If fewer than 7 measurements exist, display:

> "4-day average"

rather than pretending there are seven.

---

# 40. Weight change

Weekly:

```text
this week's average
-
previous week's average
```

Example:

```text
Week 1 average: 70.0 kg
Week 2 average: 69.7 kg

Change: -0.3 kg
```

---

# 41. Waist trend

Example:

```text
Week 1: 88.0 cm
Week 2: 87.2 cm
Week 3: 86.5 cm
Week 4: 85.8 cm
```

Show:

> Waist ↓ 2.2 cm

This is a key outcome signal.

---

# 42. Strength trend

Track selected exercises.

Example:

```text
Bench Press
60 × 8 → 60 × 10

Lat Pulldown
40 × 8 → 40 × 12

Squat
70 × 8 → 72.5 × 8
```

Could show:

> Strength trend: improving

Do not reduce all exercises to one fake "muscle score."

---

# 43. Adherence dashboard

Track:

```text
Calories
Protein
Training
Steps
Sleep
```

Example:

```text
Last 7 days

Calories target hit: 6/7
Protein target hit: 6/7
Training:            4/4
Steps target:        5/7
Sleep target:        5/7
```

Call this:

> **Plan adherence**

Do not call it:

> "Health score"

or

> "Body score"

because adherence and health are not the same thing.

---

# 44. Feature 8 — Weekly / 14-Day Review

This should be the app's smartest feature.

Example:

```text
14-DAY REVIEW

Weight trend
↓ 0.32 kg/week

Waist
↓ 0.9 cm

Protein adherence
94%

Calorie adherence
91%

Training
100%

Steps
88%

Sleep
84%

Strength
↑
```

Decision:

# 🟢 KEEP PLAN

> Your current plan appears to be working.
> Keep targets unchanged.

---

# 45. Decision Engine

The app should use conservative rules.

## Rule A — Not enough reliable data

If adherence is poor:

```text
If calorie logging < approximately 80%
OR weight measurements are too sparse
OR training data is insufficient:
```

Show:

> **INSUFFICIENT DATA**

> Improve tracking consistency before changing your calorie target.

Do not change calories.

---

# 46. Rule B — Progressing

If:

```text
weight trend ↓ slowly
AND
waist ↓ or stable
AND
strength stable/improving
AND
protein adherence acceptable
AND
overall adherence acceptable
```

Show:

# 🟢 KEEP PLAN

> The current approach is producing a favorable trend.

---

# 47. Rule C — Possible plateau

If:

```text
weight flat/up for ~14 days
AND
waist flat/up
AND
calorie adherence is good
AND
tracking quality is good
```

Show:

# 🟡 REVIEW

Possible suggestions:

> Review calorie target.

OR:

> Consider increasing average daily movement modestly.

Only suggest one primary change at a time.

Do not automatically make a large calorie cut.

---

# 48. Rule D — Too aggressive

If:

```text
weight falling very quickly
OR
strength declining significantly
OR
energy poor
OR
sleep worsening
```

Show:

# 🟠 RECOVERY REVIEW

> The current deficit may be too aggressive or recovery may be insufficient.

Do not automatically recommend more restriction.

---

# 49. Rule E — Weight stable + waist down + strength up

Show:

# 🟢 POSSIBLE RECOMPOSITION

> Scale weight is not the only signal. Your waist is decreasing while performance is improving.

This is a particularly useful case for the app.

---

# 50. Rule F — Weight down + strength down sharply

Show:

# 🟠 REVIEW RECOVERY

Possible contributing data:

- calorie deficit
- poor sleep
- low protein
- excessive training
- poor recovery
- inconsistent training

The app should not diagnose the cause.

---

# 51. Weight-loss rate reference

The other plan suggests a broad practical range around:

> **0.25%–0.75% of body weight per week**

At 70 kg:

```text
0.25% ≈ 0.18 kg/week
0.75% ≈ 0.53 kg/week
```

The app should display this as a reference range, not a promise.

It should not encourage extreme rates of loss.

---

# 52. Calorie adjustment logic

If the user is clearly plateaued and data quality is good, make only a small suggestion.

Example:

> Consider reducing average calorie target by approximately 100–150 kcal/day.

OR:

> Consider increasing average daily steps by approximately 1,500–2,000.

Never make both changes automatically at the same time.

Never reduce protein because weight loss is slow.

---

# 53. Decision Log

Every plan change should create a record.

Example:

```text
DATE
Sep 20

CHANGE
Calories: 1,800 → 1,700

WHY
14-day weight and waist trend were flat.

DATA
Calorie adherence: 91%
Protein: 95%
Training: 100%
Weight: stable
Waist: stable

REVIEW AFTER
14 days
```

This prevents random changes and gives the user a history of what actually worked.

---

# 54. Feature comparison: other GPT plan vs final decision

## Keep — essential

### Today Dashboard
**KEEP**

Core use case.

### Calories + protein tracking
**KEEP**

Core.

### Saved foods
**KEEP**

High convenience.

### Meal templates
**KEEP**

Very useful for repetitive personal meals.

### Protein-gap calculator
**KEEP, simplified**

Useful but doesn't need sophisticated AI.

### Workout logger
**KEEP**

Core.

### RIR
**KEEP**

Simple and useful.

### Progressive overload
**KEEP — HIGH PRIORITY**

One of the best features.

### Weight + waist
**KEEP — HIGH PRIORITY**

Core outcome metrics.

### Progress photos
**KEEP**

Very useful for visual comparison.

### 14-day decision engine
**KEEP — HIGH PRIORITY**

Potentially the most differentiating feature.

### Steps
**KEEP**

Simple.

### Sleep
**KEEP**

Simple recovery signal.

---

# 55. Keep but make secondary

### Muscle-volume dashboard

Useful once exercise-to-muscle mapping exists.

Do not make it central.

### Body-fat percentage

Keep as optional trend.

### Muscle mass %

Keep as optional trend.

### Visceral fat

Keep as optional trend.

### Subcutaneous fat

Keep as optional trend.

### BMI

Auto-calculate, but do not make it a success metric.

### Waist-to-height ratio

Useful reference, but secondary.

### Energy score

Useful optional daily input.

### Hunger score

Useful optional daily input.

### Digestion/bloating

Optional.

---

# 56. Hide / don't use for decisions

### Body age

Do not use as a progress score.

### Smart-scale "metabolism" claims

Do not build around them.

### Exact calorie burn from steps

Do not build.

### Spot reduction

Do not promise.

### Daily calorie adjustments

Do not do.

---

# 57. Do NOT build initially

These features are deliberately excluded from the simple version:

- social feed
- followers
- likes
- comments
- leaderboards
- public profiles
- community
- challenges
- supplement marketplace
- subscription
- AI chatbot
- AI personal trainer
- AI body-fat scanner
- food-photo calorie estimation
- barcode scanner
- giant global food database
- exercise video library
- wearable integration
- sleep-stage analysis
- exact calorie-burn calculation
- automatic medical diagnosis
- body-part fat-loss prediction
- aggressive weight-loss calculator
- "lose X kg by date" promises

They increase complexity without being necessary for the user's core objective.

---

# 58. Optional V2 features

These can be added later if the MVP is useful.

## V2 — Phone health integration

Potentially:

- Android Health Connect
- automatic steps
- weight import
- activity import

Not necessary initially.

---

## V2 — Barcode scanner

Useful for packaged foods.

But not required for a personal food database.

---

## V2 — Better recipe calculator

User enters:

```text
500g tofu
200g vegetables
10g oil
```

App calculates the entire recipe.

Then:

> 1 serving = X calories / Y protein

---

## V2 — Cloud sync

If the app is used across laptop + phone:

- optional account
- optional cloud database
- backup
- photo synchronization

The app should work without cloud sync first.

---

## V2 — Export

Very useful and simple:

> Export CSV

Data could include:

- daily food
- calories
- protein
- steps
- sleep
- weight
- waist
- workout sets
- body composition

Also:

> Import backup

---

# 59. Optional advanced nutrition features

If needed later:

### Fiber tracking

Useful for diet quality and satiety.

### Meal timing

Could display protein distribution.

But total daily protein should remain more important than exact timing.

### Restaurant meal logging

Allow:

> "Estimated meal"

with an uncertainty label.

Do not pretend estimates are exact.

---

# 60. Optional diet-break feature

The first transcript discusses diet breaks.

This can be V2.

Possible model:

```text
Current phase:
Fat-loss

After prolonged dieting:
Consider maintenance phase

Duration:
1–2 weeks

Training:
Continue

Steps:
Continue
```

The app should not automatically trigger this based on a rigid number of weeks.

---

# 61. Optional flexible-day feature

Instead of:

> Cheat day

use:

> **Flexible day**

Track:

- approximate calories,
- protein,
- meal notes.

The goal is adherence and sustainability, not punishment.

---

# 62. Optional adherence notes

Each day:

```text
Energy: 1–5
Hunger: 1–5
Stress: 1–5
Sleep: 1–5
```

These are useful when interpreting performance.

Example:

```text
Weight ↓
Strength ↓
Sleep ↓
Energy ↓
Hunger ↑
```

This is more informative than weight alone.

---

# 63. Optional "Why did progress change?" view

If the user notices a change, show relevant context.

Example:

```text
Last 7 days

Weight:
↓ 0.5 kg

Sleep:
↓ 6.4 h average

Training:
4 sessions

Calories:
94% adherence

Protein:
96%

Possible observation:
Recovery has worsened while weight loss accelerated.
```

Important:

Call it:

> **Observation**

not:

> **Diagnosis**

---

# 64. Optional exercise readiness

Before workout:

```text
Today's readiness

Energy:
3/5

Sleep:
6.2 h

Soreness:
2/5
```

Then show:

> "Consider keeping compound movements around 2–3 RIR today."

This is optional and should not automatically alter the workout.

---

# 65. Optional pain/form notes

Each set/exercise can have:

```text
Form:
1–5

Pain:
None / Mild / Significant

Notes:
Machine seat position 4
```

This is especially useful for repeated gym sessions.

The app should never diagnose an injury.

---

# 66. Optional workout analytics

Later:

- estimated 1RM
- volume trend
- rep PRs
- load PRs
- exercise history
- muscle-group volume
- training frequency

Keep these secondary to actual logging.

---

# 67. Optional progress milestones

Examples:

```text
Waist
↓ 2 cm

Bench
+5 kg

Protein
7 consecutive target days

Training
20 completed sessions
```

Avoid obsessive streak mechanics.

Use milestones as positive feedback, not punishment.

---

# 68. Optional goal phases

Allow:

```text
Current phase:
Fat-loss / Recomp

Future:
Maintenance

Future:
Lean gain
```

The same tracking infrastructure can support all phases.

---

# 69. Daily user journey

A typical day should feel like this:

## Morning

User opens app.

```text
Weight:
69.6 kg
```

Dashboard:

```text
Calories: 0 / target
Protein: 0 / target
Steps: 0
Workout: Pull
Sleep: 7h 10m
```

---

## Breakfast

User taps:

> Morning shake

One tap adds the saved meal.

---

## Lunch

User taps:

> Soy bhurji lunch

The complete template is added.

---

## Afternoon

Dashboard:

```text
Protein:
82 / 115g

Remaining:
33g
```

Tap:

> Protein options

App shows personal foods that fit remaining calories.

---

## Gym

Open:

> Pull

App displays previous performance.

User records:

```text
Lat Pulldown
40 × 10
40 × 10
40 × 9
```

App says:

> Keep 40 kg. Aim for one more total rep next time.

---

## Evening

User enters:

```text
Steps:
8,300
```

---

## Night

Dashboard:

```text
Calories: 1,780 / 1,800
Protein: 119 / 115
Steps: 8,300 / 8,000
Workout: ✓
Sleep: pending
```

Status:

> 🟢 On track

---

# 70. Weekly user journey

Once per week:

User measures:

```text
Waist: 86.8 cm
```

Takes:

- front photo
- side photo
- back photo

App compares:

```text
Weight average:
↓ 0.3 kg

Waist:
↓ 0.7 cm

Strength:
↑

Protein:
93%

Training:
100%
```

Result:

> **KEEP PLAN**

No unnecessary changes.

---

# 71. 14-day user journey

Every 14 days, app performs deeper analysis.

It checks:

- data quality
- calorie adherence
- protein adherence
- weight trend
- waist trend
- strength
- training
- steps
- sleep
- energy/hunger if available

Then produces exactly one primary recommendation:

### KEEP

or

### REVIEW ADHERENCE

or

### REVIEW CALORIES

or

### REVIEW ACTIVITY

or

### REVIEW RECOVERY

or

### INSUFFICIENT DATA

Do not produce five conflicting recommendations.

---

# 72. Example 14-day scenarios

## Scenario A — Excellent

```text
Weight       ↓ 0.35 kg/week
Waist        ↓ 1.0 cm
Strength     ↑
Protein      94%
Calories     91%
Training     100%
Steps        90%
Sleep        87%
```

Output:

> 🟢 KEEP PLAN

---

## Scenario B — Poor adherence

```text
Weight       flat
Waist        flat
Calories     55% logged
Protein      70%
Training     80%
```

Output:

> ⚪ INSUFFICIENT DATA

> Improve tracking consistency before changing calorie targets.

---

## Scenario C — True possible plateau

```text
Weight       flat for 14 days
Waist        flat
Calories     94% adherence
Protein      96%
Training     100%
Steps        95%
```

Output:

> 🟡 REVIEW

> Your trend has been flat despite good adherence. Consider one small adjustment: calories OR activity.

---

## Scenario D — Too aggressive

```text
Weight       ↓ 0.9 kg/week
Strength     ↓
Sleep        ↓
Energy       ↓
```

Output:

> 🟠 RECOVERY REVIEW

> The current rate of loss may be too aggressive or recovery may be insufficient. Do not increase restriction.

---

## Scenario E — Recomposition signal

```text
Weight       stable
Waist        ↓ 1.1 cm
Strength     ↑
Protein      95%
Training     100%
```

Output:

> 🟢 POSSIBLE RECOMPOSITION

> Keep the plan and continue monitoring.

---

# 73. What the app should NOT say

Avoid:

> "You will lose 5 kg in 30 days."

Avoid:

> "You will reach 12% body fat by November."

Avoid:

> "You burned exactly 438 calories walking."

Avoid:

> "Your metabolism is broken."

Avoid:

> "Your body age increased, so you are unhealthy."

Avoid:

> "You must train every set to failure."

Avoid:

> "Belly fat will disappear in exactly X weeks."

Avoid:

> "You lost exactly 1.3% body fat."

Use uncertainty where uncertainty exists.

---

# 74. Recommended language

Instead of:

> "You failed today."

Say:

> "Today was below target. Weekly consistency matters more."

Instead of:

> "You are not losing fat."

Say:

> "The available data does not yet show a clear downward waist trend."

Instead of:

> "Cut 300 calories."

Say:

> "Your 14-day trend is flat despite good adherence. Consider a small adjustment."

Instead of:

> "You lost muscle."

Say:

> "Strength performance has declined. Review recovery and training performance."

---

# 75. Core screens

A very small navigation system is enough.

## Screen 1 — Home

Today dashboard.

## Screen 2 — Food

Food + meal logging.

## Screen 3 — Train

Workout logging.

## Screen 4 — Progress

Weight, waist, strength, photos, body parameters.

## Screen 5 — Review / Plan

Targets + weekly/14-day review.

Optional:

## Settings

Profile, foods, exercises, targets, data export.

---

# 76. Home screen example

```text
LEANLOG

Today

Calories
1,620 / 1,800 kcal

Protein
108 / 115 g

Steps
7,240 / 8,000

Sleep
7h 20m

Workout
✓ Push

-----------------------

NEXT ACTION

Need ~7g protein.

[Find protein]

-----------------------

Status
🟢 ON TRACK
```

---

# 77. Food screen example

```text
FOOD

Breakfast
600 kcal
36g protein

Lunch
520 kcal
39g protein

Snack
180 kcal
15g protein

Dinner
+ Add

----------------

TOTAL
1,300 kcal
90g protein

TARGET
1,800 kcal
115g protein

[Add Food]
[Saved Meals]
[Repeat Yesterday]
```

---

# 78. Train screen example

```text
PUSH

Bench Press

Previous:
60kg × 8
60kg × 8
60kg × 7

Today:

60 kg   9 reps   RIR 2
60 kg   8 reps   RIR 1
60 kg   8 reps   RIR 1

Progress:
+2 total reps

Next:
Keep 60 kg
Aim for 9, 9, 8+
```

---

# 79. Progress screen example

```text
PROGRESS

Weight
70.0 → 69.2 kg

Waist
88.0 → 86.5 cm

Strength
↑

Protein adherence
93%

Training adherence
100%

Steps
8,120 average

Sleep
7.3h average

------------------

🟢 GOOD TREND

Keep current targets.
```

---

# 80. Body Check-in screen example

```text
BODY CHECK-IN

Date: Sep 6

Weight
70.0 kg

Waist
[ enter ]

Estimated body fat
26.0 %

Muscle mass
31.2 %

Visceral fat
9.5

Subcutaneous fat
18 %

BMI
25.7

BMR
1,589 kcal

Body age
38
(non-actionable scale estimate)

[Save Check-in]
```

---

# 81. Body history example

```text
BODY HISTORY

          Start     Current

Weight    70.0      68.8 kg
Waist     88.0      85.8 cm
BF%       26.0      ~25%
Muscle    31.2      ~31.8%
Visceral   9.5       ~9.2
```

Use approximate/trend wording for scale-derived body composition.

---

# 82. Plan screen

Show:

```text
CURRENT PLAN

Goal
Fat loss + muscle retention/recomposition

Calories
1,650–1,850 kcal

Protein
110–120 g

Steps
8,000

Sleep
7–9 h

Training
5–6 sessions/week

Review
Every 14 days
```

All targets should be editable.

The app should distinguish:

- estimated targets,
- user-selected targets,
- observed trends.

---

# 83. Target philosophy

Targets are not commandments.

Examples:

### Calories

A range may be more psychologically useful than one exact number.

### Protein

Use a practical range rather than pretending one number is magic.

The other plan suggested approximately 1.6–2.0 g/kg as a practical protein target. For 70 kg this corresponds to approximately:

```text
112–140 g/day
```

The app can allow a target around 110–120g as an initial personal setting while keeping the target editable.

### Steps

Start around 8,000 if sustainable, rather than forcing 10,000 immediately.

### Sleep

Target roughly 7–9 hours.

---

# 84. Important distinction: estimated vs observed maintenance

The app should eventually show:

```text
Estimated maintenance:
~X kcal

Observed maintenance:
~Y kcal
```

The first comes from an estimate.

The second is inferred from actual:

- calorie intake,
- weight trend,
- time.

This distinction prevents users from treating a calculator as absolute truth.

---

# 85. Optional "maintenance learning" feature

Later, the app could estimate:

> "Based on your last several weeks, your current intake appears consistent with approximately X kcal/day of maintenance."

This should be labelled:

> **Observed estimate**

not exact.

It requires enough reliable data.

---

# 86. Adherence calculation

Keep it understandable.

Possible daily statuses:

```text
Calories     ✓
Protein      ✓
Training     ✓
Steps        ✗
Sleep        ✓
```

Weekly:

```text
Calories     86%
Protein      93%
Training     100%
Steps        79%
Sleep        85%
```

Do not create a fake scientifically weighted "recomp score."

If a combined score is used, call it:

> **Plan adherence**

and explain what it includes.

---

# 87. Data quality

This is an important hidden feature.

The app should know whether its recommendation is trustworthy.

For example:

```text
Data quality:
🟢 Good
```

Requirements might include:

- enough weight measurements,
- enough calorie logging,
- enough training records,
- recent waist measurement.

If data quality is poor:

> "Not enough reliable data to recommend a calorie adjustment."

This is better than generating confident nonsense.

---

# 88. The app's hierarchy of evidence

When determining progress:

### Highest importance

1. Waist trend
2. Strength/performance trend
3. Weight trend

### Supporting

4. Progress photos
5. Protein adherence
6. Calorie adherence
7. Training adherence
8. Steps
9. Sleep

### Secondary estimates

10. Body-fat %
11. Muscle-mass %
12. Visceral fat
13. Subcutaneous fat

### Non-actionable

14. Body age

---

# 89. What should be editable?

Everything personal.

Allow the user to change:

- calorie target
- protein target
- step target
- sleep target
- workout schedule
- exercise rep ranges
- set targets
- RIR defaults
- saved foods
- meal templates
- body-composition fields

Do not bury important targets behind complex settings.

---

# 90. Personalization without AI

The app can feel intelligent without an LLM.

Use:

- previous meals
- previous workout
- previous body measurements
- previous adherence
- simple formulas
- decision rules

Example:

> "Last time you did 40kg × 10,10,9. Try 40kg again and beat 29 total reps."

That is deterministic and reliable.

---

# 91. AI features — optional only

AI should NOT be required for the core product.

Potential future AI:

### Natural language meal entry

User:

> "I had 2 rotis, 150g curd and 50g soy chunks."

AI parses it into food entries.

### Natural language workout entry

User:

> "Bench 60 for 9, 8, 8 at around 2 RIR."

AI parses sets.

### Weekly summary

AI turns structured data into:

> "Your waist fell 0.8cm while bench performance improved. Your calorie adherence was 91%."

AI should summarize data, not invent conclusions.

---

# 92. AI features to avoid

Do not initially use AI for:

- exact calorie estimation from photos,
- exact body-fat estimation,
- medical diagnosis,
- injury diagnosis,
- guaranteed weight-loss prediction,
- automatic severe calorie restriction,
- "optimal" workout claims,
- fake certainty.

---

# 93. Optional notifications

Keep notifications minimal.

Possible:

> "Don't forget today's weight."

> "You are 25g short of your protein target."

> "Today's workout is Pull."

> "Weekly check-in is due."

Do not spam.

Allow all notifications to be disabled.

---

# 94. Optional dashboard modes

Could later offer:

### Simple mode

Only:

- calories
- protein
- steps
- workout
- weight

### Detailed mode

Adds:

- sleep
- RIR
- body composition
- muscle volume
- adherence
- energy/hunger

For the first version, simple mode is preferable.

---

# 95. Core database concepts

The product logic revolves around these entities:

## Profile

Personal baseline and targets.

## Food

Reusable nutrition item.

## Meal Template

Reusable combination of foods.

## Meal Log

Food actually consumed.

## Workout Session

Workout on a date.

## Workout Set

Exercise performance.

## Body Log

Weight/body measurements/recovery data.

## Progress Photo

Visual check-in.

## Review

Periodic analysis.

## Decision Log

Changes made to the plan.

---

# 96. Example complete day data

```text
DATE
Sep 6

BODY
Weight: 70.0 kg

NUTRITION
Calories: 1,780
Protein: 119 g

ACTIVITY
Steps: 8,300

RECOVERY
Sleep: 7.2 h
Energy: 4/5
Hunger: 2/5

TRAINING
Push

Bench:
60 × 9 @ RIR 2
60 × 8 @ RIR 1
60 × 8 @ RIR 1

ADHERENCE
Calories: ✓
Protein: ✓
Steps: ✓
Training: ✓
Sleep: ✓
```

---

# 97. Example complete week

```text
WEEK 1

Average weight:
69.7 kg

Weight change:
-0.3 kg

Waist:
87.4 cm
-0.6 cm

Calories:
91% adherence

Protein:
94%

Training:
4/4

Steps:
7,850 average

Sleep:
7.3 h average

Strength:
Stable / slightly improving

Photos:
Uploaded

RESULT:
🟢 KEEP PLAN
```

---

# 98. Example bad-data week

```text
WEEK

Average weight:
insufficient data

Waist:
not measured

Calories:
52% logged

Protein:
67%

Training:
2 sessions

Steps:
unknown
```

Result:

> ⚪ **INSUFFICIENT DATA**

> "Don't change the plan yet. Improve tracking consistency first."

This is an important feature, not a failure.

---

# 99. Example plateau

```text
14 DAYS

Weight:
70.1 → 70.2 kg

Waist:
88.0 → 88.1 cm

Calories:
93% adherence

Protein:
96%

Training:
100%

Steps:
94%

Sleep:
good
```

Result:

> 🟡 **REVIEW**

> "Your weight and waist have been approximately flat despite good adherence. Consider one small adjustment to calories or activity."

---

# 100. Example recovery problem

```text
14 DAYS

Weight:
↓ quickly

Waist:
↓

Strength:
↓↓

Sleep:
6.1h average

Energy:
2/5

Hunger:
5/5
```

Result:

> 🟠 **RECOVERY REVIEW**

> "Your rate of loss and recovery signals suggest reviewing the aggressiveness of the current plan. Do not increase restriction."

---

# 101. Final feature priority

## Tier 1 — Absolutely necessary

These define the product:

1. Profile / goals
2. Daily calorie target
3. Protein target
4. Food logging
5. Saved foods
6. Saved meals
7. Daily calorie/protein totals
8. Workout logging
9. Weight/reps/sets
10. RIR
11. Progressive overload
12. Steps
13. Weight tracking
14. Waist tracking
15. Progress dashboard
16. Weekly/14-day review

---

## Tier 2 — Strongly recommended

17. Sleep
18. Progress photos
19. Body-composition history
20. Protein-gap suggestions
21. Repeat yesterday
22. Auto-added recurring meals
23. Training volume
24. Energy/hunger
25. Decision log
26. Data-quality indicator

---

## Tier 3 — Useful later

27. Recipe calculator
28. CSV export/import
29. Health Connect
30. Barcode scanning
31. Cloud backup
32. Advanced workout analytics
33. Maintenance-calorie learning
34. Flexible days
35. Diet-break tracking
36. Notifications
37. Natural-language AI logging
38. AI weekly summaries

---

## Tier 4 — Avoid

39. Social feed
40. Leaderboards
41. AI body-fat scanner
42. Food-photo calorie estimation
43. Exact calorie-burn calculator
44. Body-age optimization
45. Spot-reduction predictions
46. Medical diagnosis
47. Guaranteed transformation timelines
48. Aggressive automatic calorie cuts
49. Supplement marketplace
50. Subscription mechanics

---

# 102. The final product in one sentence

> **LeanLog is a private personal tracker that combines calorie/protein logging, progressive resistance training, activity, recovery and body measurements to determine whether the user is becoming leaner while maintaining or improving muscle performance.**

---

# 103. The final daily loop

```text
EAT
 ↓
Hit reasonable calorie target
 ↓
Hit protein target
 ↓
TRAIN
 ↓
Track sets + reps + RIR
 ↓
PROGRESS
 ↓
Increase reps/load over time
 ↓
MOVE
 ↓
Hit sustainable step target
 ↓
RECOVER
 ↓
Sleep reasonably
 ↓
MEASURE
 ↓
Weight + waist + photos + strength
 ↓
REVIEW
 ↓
Keep / improve adherence / adjust
```

---

# 104. The core mental model for the AI building the app

When using an AI coding assistant, give it this conceptual hierarchy:

```text
PRIMARY GOAL
Lean down while maintaining/building muscle

PRIMARY OUTCOME SIGNALS
1. Waist trend
2. Strength trend
3. Weight trend

BEHAVIOR SIGNALS
4. Calories
5. Protein
6. Training
7. Steps
8. Sleep

SECONDARY MEASUREMENTS
9. Body fat estimate
10. Muscle mass estimate
11. Visceral fat
12. Subcutaneous fat

NON-ACTIONABLE
13. Body age

SMART LOGIC
Use trends, not single days.

ADJUSTMENT LOGIC
Only suggest changes when enough reliable data exists.

DEFAULT ACTION
If progressing:
KEEP PLAN.

If poor adherence:
FIX ADHERENCE.

If recovery is poor:
REVIEW RECOVERY.

If genuine plateau with good adherence:
MAKE ONE SMALL CHANGE.

NEVER
Make extreme promises or automatic aggressive changes.
```

---

# 105. Product definition of "done"

The app is already useful when the user can:

- enter their profile,
- set calorie/protein/step targets,
- log food,
- save meals,
- see daily calories/protein,
- log a workout,
- record weight/reps/RIR,
- receive a progression suggestion,
- log steps and sleep,
- record weight and waist,
- upload weekly photos,
- view trends,
- record body-composition readings,
- and receive a simple KEEP/REVIEW/INSUFFICIENT DATA result.

Everything beyond that is enhancement.

---

# 106. Final recommendation

Do not let the project become a "fitness super app."

The strongest personal version is deliberately narrow:

> **Food → Training → Activity → Recovery → Body measurements → Decision**

The most valuable differentiators are:

### 1. Progressive overload tracking

The app remembers exactly what happened last time.

### 2. Body-change tracking

Weight + waist + photos + strength.

### 3. 14-day decision system

The app tells you whether to:

> **KEEP**

> **FIX ADHERENCE**

> **REVIEW RECOVERY**

> **REVIEW**

rather than constantly changing the plan.

### 4. Personal food/meal system

Your actual foods and meals, not an enormous generic database.

### 5. Body-parameter history

Your smart-scale numbers are recorded but correctly treated as estimates and secondary signals.

That combination is enough to create a genuinely useful personal lean-recomposition tracker without turning it into a complicated commercial fitness platform.


# 107. Free technology stack — recommended

This section defines the practical technology choices for the personal version.

The goal is:

> **$0 software cost + local-first + simple enough for an AI coding assistant to implement quickly.**

The application does NOT need a paid backend for the first version.

---

## 107.1 Recommended stack

| Area | Recommendation | Cost |
|---|---|---:|
| Language | TypeScript | Free |
| UI | React | Free / open source |
| Build tool | Vite | Free / open source |
| Styling | Tailwind CSS OR plain CSS | Free |
| Local database | IndexedDB via Dexie | Free / open source |
| Charts | Recharts | Free / open source |
| Validation | Zod | Free / open source |
| Forms | React Hook Form | Free / open source |
| Icons | Lucide React | Free / open source |
| Date handling | date-fns | Free / open source |
| PWA | vite-plugin-pwa | Free / open source |
| Testing | Vitest + Testing Library | Free / open source |
| Hosting | GitHub Pages / Cloudflare Pages / Netlify free tier | Free tier |
| Version control | Git + GitHub | Free tier |
| Optional query/cache | TanStack Query | Free / open source |
| Optional state management | Zustand | Free / open source |

Recommended default:

```text
React
+
TypeScript
+
Vite
+
Tailwind CSS
+
Dexie
+
Recharts
+
Zod
+
React Hook Form
+
Lucide
+
date-fns
+
vite-plugin-pwa
+
Vitest
```

Do not install every library automatically. Keep dependencies small.

---

# 108. Why this stack fits the app

## React

Use React for:
- dashboard
- forms
- workout logger
- food logger
- charts
- reusable UI components

React officially supports TypeScript integration. citeturn0search8

---

## TypeScript

Use TypeScript because the app contains many related data structures:

- Food
- Meal
- FoodLog
- Workout
- Exercise
- Set
- BodyLog
- DailyLog
- Review
- DecisionLog

Strong typing will reduce AI-generated coding mistakes.

---

## Vite

Use Vite as the development/build tool.

Reasons:
- fast local development,
- simple React setup,
- simple static deployment,
- excellent fit for a personal SPA/PWA.

---

# 109. Local-first architecture

This should be the default architecture.

The app should work without an account and without an internet connection.

```text
React UI
   ↓
Application logic
   ↓
Dexie
   ↓
IndexedDB
   ↓
Browser/device
```

No server is required for the core experience.

This is especially useful because the user may use the app:

- in a gym with poor internet,
- while travelling,
- at home,
- on a phone,
- on a laptop.

---

# 110. Dexie + IndexedDB

Use:

> **Dexie.js**

as the developer-friendly layer over IndexedDB.

Dexie's official React documentation supports using Dexie with React and `dexie-react-hooks`. citeturn0search15

Recommended packages:

```text
dexie
dexie-react-hooks
```

Use IndexedDB for:

- foods,
- meal templates,
- food logs,
- workouts,
- sets,
- body measurements,
- photos metadata,
- daily logs,
- reviews,
- decisions,
- settings.

---

# 111. Why not localStorage as the main database?

Do not use localStorage for the whole application.

It is fine for tiny preferences, but the app contains structured historical data.

Use:

```text
IndexedDB / Dexie
```

for actual application data.

Possible localStorage use:

```text
theme = "dark"
lastSelectedTab = "home"
```

But not:

```text
allWorkoutHistory
allFoodLogs
allPhotos
```

---

# 112. PWA

Make the app a Progressive Web App.

Use:

> `vite-plugin-pwa`

The PWA can provide:

- installable app-like experience,
- offline caching,
- app icon,
- standalone launch,
- basic offline behavior.

The Vite PWA documentation provides a React integration and uses Workbox underneath. citeturn0search14

Important:

The app should still work without PWA installation.

---

# 113. Static hosting

The core application can be hosted as a static site.

Possible free options:

### GitHub Pages

Good for:
- personal project,
- GitHub repository,
- static React/Vite app.

### Cloudflare Pages

Good for:
- simple static deployments,
- automatic builds,
- free-tier personal projects.

### Netlify

Good for:
- simple deployment,
- Git-based builds,
- free-tier personal projects.

Do not add a paid server simply because the app has a database.

The initial database is local.

---

# 114. Tailwind vs plain CSS

Either is acceptable.

### Recommendation

Use Tailwind if the AI coding assistant is comfortable with it.

Use plain CSS/CSS modules if you want fewer dependencies and maximum simplicity.

Do not add a UI component framework unless necessary.

Avoid building the project around:
- Material UI,
- Ant Design,
- huge component libraries

unless the AI-generated UI quality is significantly improved.

---

# 115. Recharts for analytics

Use:

> **Recharts**

for the app's charts.

Required charts:

### Chart 1 — Weight trend

Line chart.

```text
Date → 7-day average weight
```

### Chart 2 — Waist trend

Line chart.

```text
Date → waist cm
```

### Chart 3 — Strength trend

Line chart for selected exercises.

```text
Date → load or estimated performance
```

### Chart 4 — Calories vs target

Optional line/bar chart.

### Chart 5 — Protein vs target

Optional bar/line chart.

### Chart 6 — Steps

Optional line chart.

Do not put ten charts on one screen.

---

# 116. Chart design rules

Every chart must answer a question.

Bad:

> "Here are all your metrics."

Good:

> "Is my weight trending down?"

Good:

> "Is my waist decreasing?"

Good:

> "Is my bench performance improving?"

Good:

> "Am I consistently hitting protein?"

---

# 117. Recommended chart hierarchy

## Primary progress chart

### Weight trend

Show:

```text
Daily weight
+
7-day average
```

The 7-day average should be visually emphasized.

---

## Secondary progress chart

### Waist

Simple line.

---

## Training chart

For a selected exercise:

```text
Bench Press

Date
vs
Total reps at a given load
```

Or:

```text
Estimated performance
```

Avoid making 1RM calculations the primary metric unless the user wants them.

---

# 118. Chart scientific/interpretation rules

The chart layer must never create a conclusion simply because a line moved.

Example:

Bad:

> "Your body fat dropped because the graph went down."

Better:

> "Recorded body-fat estimates have trended downward."

Bad:

> "You lost muscle because muscle mass fell 0.4%."

Better:

> "The scale's muscle-mass estimate changed. Strength and waist trends are more useful for interpreting your progress."

---

# 119. Date handling — date-fns

Use:

> `date-fns`

for:
- week boundaries,
- 7-day windows,
- 14-day review windows,
- date formatting,
- comparing dates,
- calculating elapsed days.

Avoid manually manipulating date strings throughout the app.

---

# 120. Validation — Zod

Use:

> `zod`

to validate structured data.

Examples:

```text
Food
WorkoutSet
BodyLog
DailyLog
Profile
Targets
Review
```

Example conceptual validation:

```text
weight:
positive number

waist:
positive number

protein:
>= 0

calories:
>= 0

RIR:
0–5
```

Validation is especially important for AI-generated code because it prevents malformed data from silently entering the local database.

---

# 121. Forms — React Hook Form

Use:

> `react-hook-form`

for complex forms such as:

- profile setup,
- food creation,
- meal creation,
- body check-in,
- exercise setup,
- workout logging,
- target settings.

For extremely small forms, normal React state is fine.

Do not use a form library everywhere just because it exists.

---

# 122. Icons — Lucide React

Use:

> `lucide-react`

for simple consistent icons.

Examples:

- Home
- Utensils
- Dumbbell
- Scale
- TrendingUp
- Moon
- Footprints
- Settings
- Plus
- Check
- ChevronRight

Avoid emoji as the main UI icon system.

Emoji can still appear in friendly text if desired.

---

# 123. State management

Do not add Redux unless the application actually needs it.

Start with:

- React state,
- context where appropriate,
- Dexie as persistent source of truth.

Optional:

> Zustand

if cross-screen UI state becomes complicated.

---

# 124. TanStack Query — optional, not necessary for V1

TanStack Query is excellent for server-state fetching/caching, and its current React documentation supports TypeScript. citeturn0search7turn0search2

But this application is primarily local-first.

Therefore:

### V1

Do not require TanStack Query.

### V2

Use it if the application gets:
- cloud sync,
- remote food database,
- Health Connect bridge/backend,
- AI service,
- remote configuration.

This keeps V1 simpler.

---

# 125. Testing stack

Use:

> **Vitest**

for logic/unit tests.

Use:

> **React Testing Library**

for important UI behavior.

The most important tests are NOT pixel tests.

Test the logic.

---

# 126. Critical scientific/business-logic tests

The following should have automated tests.

## Test 1 — BMI

Given:

```text
70 kg
165 cm
```

Expected:

```text
~25.7
```

---

## Test 2 — Protein remaining

Given:

```text
target = 120g
consumed = 85g
```

Expected:

```text
35g
```

---

## Test 3 — Calories remaining

```text
target = 1800
consumed = 1420
```

Expected:

```text
380
```

---

## Test 4 — 7-day average

Given seven weights:

```text
70
69.8
70.1
69.6
69.7
69.5
69.4
```

Return the arithmetic mean.

---

## Test 5 — Insufficient data

If only two weight measurements exist:

Do not claim:

> "7-day average"

Instead:

> "2-day average"

or:

> "Not enough data."

---

## Test 6 — Progressive overload

If all sets hit the upper rep range with appropriate RIR:

Return:

> increase load suggestion

Otherwise:

> keep load / add reps

---

## Test 7 — Plateau logic

If:

- sufficient data,
- good adherence,
- weight flat,
- waist flat,

then:

> REVIEW

not:

> automatic calorie cut.

---

# 127. Scientific evidence layer

The app should have a small internal "evidence rules" document.

Do NOT let an AI coding assistant invent health recommendations.

Create a file conceptually called:

```text
evidence-rules.md
```

It should contain:

- source,
- recommendation,
- confidence,
- how the app uses it,
- what the app must not infer.

---

# 128. Preferred evidence hierarchy

When deciding what the app should recommend, prioritize:

## Level 1

Systematic reviews / umbrella reviews / meta-analyses.

## Level 2

Major professional organizations' evidence-based position stands.

Examples:
- ACSM
- other relevant professional bodies

## Level 3

Government/public-health guidance.

Example:
- CDC

## Level 4

High-quality individual trials.

## Level 5

Expert articles.

## Level 6

YouTube/video advice.

YouTube transcripts are useful for extracting the user's desired workflow and practical ideas, but they should NOT automatically become scientific rules.

---

# 129. Scientific review sources

For exercise programming, use current evidence-based guidance from organizations such as ACSM.

ACSM states that its Position Stands are developed using an evidence-based methodology involving literature review, risk-of-bias evaluation and grading of evidence. citeturn0search1turn0search13

ACSM's 2026 resistance-training position stand is particularly relevant because it summarizes evidence from more than 137 studies and 30,000+ participants. citeturn0search3

ACSM's current guidance also emphasizes that training variables such as load and volume should be tailored to the individual's goals, and that advanced techniques such as training to momentary failure are not strictly necessary for the average healthy adult. citeturn0search10

Therefore the app should NOT hard-code:

> "Every final set must reach failure."

Instead it should track RIR and support sensible progression.

---

# 130. Weight-loss guidance source

The CDC describes gradual, steady weight loss as more sustainable and gives approximately 1–2 lb/week as a general public-health reference. citeturn0search0

The app should therefore:

- avoid extreme targets,
- avoid rapid-loss promises,
- use trend monitoring,
- allow individualized targets,
- flag unusually rapid loss for review.

The app should not simply copy the 1–2 lb/week number into every user's plan.

---

# 131. Scientific rules should be separated from app rules

This is extremely important.

### Scientific guidance

Example:

> Resistance training supports strength/hypertrophy outcomes.

### App implementation

Example:

> Record exercises, sets, reps and load so the user can observe progression.

### App decision

Example:

> If performance is improving while waist decreases, show "KEEP PLAN."

The app should not pretend that the last statement is a clinical guideline.

It is a practical tracking heuristic.

---

# 132. Evidence labels

For recommendation cards, optionally show:

```text
Evidence:
Strong / Moderate / Practical heuristic
```

Examples:

### Progressive resistance training

```text
Evidence: Strong
```

### Weight trend using 7-day averages

```text
Evidence: Practical measurement method
```

### Waist + strength as a recomp signal

```text
Evidence: Practical heuristic
```

### Consumer-scale body age

```text
Evidence: Not actionable
```

This prevents the UI from giving every feature equal scientific authority.

---

# 133. Avoid false precision

The application should distinguish:

### Measured

```text
Weight: 70.0 kg
Waist: 86.5 cm
```

### Estimated

```text
Body fat: 26.0% estimated by device
```

### Calculated

```text
BMI: 25.7
```

### Inferred

```text
Possible maintenance intake: ~X kcal
```

### Heuristic

```text
KEEP PLAN
```

This classification should appear in the data model or at least in documentation.

---

# 134. Scientific review workflow for future AI changes

Whenever an AI coding assistant proposes a new health recommendation:

1. Identify the claim.
2. Ask what evidence supports it.
3. Prefer systematic reviews / professional guidelines.
4. Record the source.
5. Decide whether the claim is:
   - evidence-backed,
   - reasonable heuristic,
   - uncertain,
   - or unsupported.
6. Only then add it to app logic.

Never allow:

> "GPT said this is optimal"

to become a product rule.

---

# 135. Chart library decision

Use Recharts for V1 because the app only needs:

- line charts,
- bar charts,
- possibly scatter charts.

Do not use a heavy visualization platform.

Chart examples:

```text
Weight trend → Line
Waist trend → Line
Protein adherence → Bar
Training frequency → Bar
Exercise performance → Line
```

---

# 136. Photo storage strategy

For V1, keep photos local.

Possible browser storage:

- IndexedDB,
- Blob storage inside IndexedDB.

Do not upload body photos to a server.

This provides:

- privacy,
- no backend bill,
- no account requirement.

Important:

Body photos are sensitive personal data. The app should make it obvious that they are stored locally.

---

# 137. Backup strategy

Local-first means there is a potential device-loss risk.

Add:

> **Export Backup**

Later.

Possible format:

```text
leanlog-backup.json
```

Containing:
- profile,
- foods,
- meals,
- logs,
- workouts,
- body measurements,
- settings.

Photos can be exported separately or bundled later.

---

# 138. Import strategy

Allow:

> Import Backup

Before importing:

```text
This may replace or merge local data.

[Cancel]
[Import]
```

Never silently destroy existing data.

---

# 139. Privacy model

For V1:

```text
No account
No server
No analytics
No advertising
No cloud body photos
```

This is an excellent fit for a personal health/fitness tracker.

If analytics are added later, make them optional and privacy-conscious.

---

# 140. Free does not mean "use random libraries"

The AI coding assistant should prefer:

- mature,
- documented,
- actively maintained,
- open-source,
- well-supported packages.

Avoid obscure packages simply because they are free.

---

# 141. Dependency philosophy

Every dependency should answer:

> "What problem does this solve that is actually worth adding?"

Recommended:

```text
react
react-dom
typescript
vite
dexie
dexie-react-hooks
recharts
zod
react-hook-form
lucide-react
date-fns
vite-plugin-pwa
vitest
@testing-library/react
```

Optional:

```text
zustand
@tanstack/react-query
```

Do not add both Zustand and another global-state library.

---

# 142. Recommended project-level logical architecture

The AI should conceptually separate:

```text
UI
↓
Hooks / application services
↓
Domain logic
↓
Database repository
↓
Dexie / IndexedDB
```

Most importantly:

### Health/review logic should NOT live inside UI components.

For example, don't put the plateau algorithm directly inside:

```text
ProgressPage.tsx
```

Instead conceptually isolate:

```text
progressEngine
reviewEngine
nutritionCalculations
trainingProgression
trendCalculations
```

This makes the logic testable.

---

# 143. Domain modules

Recommended logical modules:

```text
nutrition
training
body
activity
recovery
progress
review
settings
storage
```

Each module should have:
- types,
- calculations,
- validation,
- tests.

---

# 144. Core calculation library

The app should have deterministic pure functions for:

```text
calculateBMI()
calculateProteinRemaining()
calculateCaloriesRemaining()
calculateDailyTotals()
calculateMovingAverage()
calculateWeightTrend()
calculateWaistTrend()
calculateAdherence()
calculateWeeklyVolume()
suggestNextLoad()
evaluateProgress()
evaluateDataQuality()
generateReview()
```

These functions should not depend on React.

---

# 145. Trend calculations

The app should distinguish:

### Raw value

```text
70.0 kg
```

### Moving average

```text
69.7 kg
```

### Change

```text
-0.3 kg
```

### Rate

```text
-0.3 kg/week
```

### Confidence/data quality

```text
Good
```

The app should never confuse these.

---

# 146. Weight trend chart

Recommended display:

```text
Weight

71 ┤
70 ┤ ●
69 ┤   ●──●
68 ┤       ●──●
   └──────────────
```

But the actual UI should use Recharts.

Show:
- raw measurements optionally,
- smoothed 7-day average prominently.

---

# 147. Waist chart

Simple:

```text
Waist (cm)

88 ┤●
87 ┤  ●
86 ┤    ●
85 ┤      ●
   └────────────
```

No need for multiple axes.

---

# 148. Exercise performance chart

For example:

```text
Bench Press

Sep 1     60 × 8
Sep 8     60 × 9
Sep 15    60 × 10
Sep 22    62.5 × 8
```

Use one consistent metric.

Avoid comparing incompatible exercises in the same chart.

---

# 149. Optional estimated 1RM

Can be added later.

If implemented, clearly label:

> Estimated 1RM

not:

> Actual strength

Because it is formula-derived.

Possible formula can be documented separately.

This feature is not required for MVP.

---

# 150. AI coding assistant guardrails

The AI building the application should be instructed:

### Rule 1

Do not invent medical/scientific claims.

### Rule 2

Do not change nutrition/training recommendation logic without updating the evidence rules.

### Rule 3

Keep health calculations deterministic.

### Rule 4

Do not put core business logic directly into UI components.

### Rule 5

Do not introduce a backend unless there is a clear requirement.

### Rule 6

Do not replace local-first architecture with authentication by default.

### Rule 7

Do not add a dependency without explaining why it is needed.

### Rule 8

Every new recommendation must have:
- rationale,
- evidence classification,
- test case.

### Rule 9

Never make body-fat scale estimates appear exact.

### Rule 10

Never make a diagnosis.

---

# 151. AI-generated code review checklist

After each major feature, ask the coding AI to verify:

```text
[ ] TypeScript compiles
[ ] No console errors
[ ] Database schema is valid
[ ] Existing data is preserved during schema upgrades
[ ] Calculations have unit tests
[ ] Empty states work
[ ] Invalid inputs are rejected
[ ] Mobile layout works
[ ] Offline mode works
[ ] Charts handle missing data
[ ] No false scientific claims
[ ] No health diagnosis
[ ] No automatic extreme recommendations
```

---

# 152. Scientific recommendation review checklist

Before adding any new recommendation:

```text
CLAIM:
What exactly is the app saying?

SOURCE:
Where does it come from?

EVIDENCE LEVEL:
Systematic review / guideline / trial / heuristic?

POPULATION:
Does the evidence apply to healthy adults like the intended user?

CERTAINTY:
High / moderate / uncertain?

IMPLEMENTATION:
What exactly will the app do?

SAFETY:
Could the rule encourage harmful behavior?

TEST:
What examples should produce each outcome?
```

---

# 153. Final recommended technology stack

## Core

```text
TypeScript
React
Vite
Tailwind CSS
Dexie
IndexedDB
Recharts
Zod
React Hook Form
Lucide React
date-fns
vite-plugin-pwa
Vitest
React Testing Library
```

## Optional

```text
Zustand
TanStack Query
```

## Hosting

```text
GitHub Pages
OR
Cloudflare Pages
OR
Netlify free tier
```

## Database

```text
IndexedDB locally
```

## Backend

```text
None for V1
```

## Authentication

```text
None for V1
```

## AI

```text
Optional
Not required for core functionality
```

---

# 154. Technology decision summary

### Best overall choice

> **React + TypeScript + Vite + Dexie + Recharts + Zod + Tailwind + PWA**

because it gives:

- zero required backend cost,
- offline support,
- local data,
- charts,
- structured validation,
- installable app,
- strong AI coding-assistant compatibility,
- easy static deployment.

---

# 155. Scientific decision summary

The app should use evidence to determine **what kinds of behavior are reasonable**, but it should use transparent deterministic rules to determine **what the app displays from the user's own data**.

For example:

```text
Evidence
↓
Resistance training is useful for strength/hypertrophy
↓
App feature
↓
Workout logging + progressive progression
↓
User data
↓
Strength trend
↓
Review heuristic
↓
"Strength is stable/improving"
```

This is much safer than:

```text
GPT says:
"You need exactly 12 sets and failure on the final set."
```

---

# 156. Final "free + scientific + simple" architecture

```text
                LEANLOG
                   │
        ┌──────────┴──────────┐
        │                     │
      DAILY                 REVIEW
        │                     │
   ┌────┼────┐          ┌─────┼─────┐
   │    │    │          │     │     │
 Food Train Move      Body  Trends Evidence
   │    │    │          │     │     │
   └────┼────┘          └─────┼─────┘
        │                     │
        └──────────┬──────────┘
                   ↓
             DECISION ENGINE
                   ↓
       KEEP / REVIEW / RECOVERY /
       ADHERENCE / INSUFFICIENT DATA
```

This should remain the core product even if optional features are added later.
