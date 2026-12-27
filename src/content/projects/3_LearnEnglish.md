---
title: "Chalo English: first words for a solo trip"
tag: "Product build · Language learning"
summary: A phone app that teaches a Hindi-speaking parent the English she needs to travel to the US alone, using Hindi meanings, Hindi-script pronunciation, short quizzes and cards she can show to airport staff.
result: "Live app with 121 words and phrases across 9 topics; works without internet once opened"
status: shipped
order: 3
featured: true
---

**Live app:** https://learnenglish-4d970.web.app/chalo-english/

## Problem

A Hindi-speaking parent was preparing to visit the US on her own. She reads Hindi well and knows the English alphabet, but only a few English words.

On the journey she would need to follow airport signs, answer an officer's questions and ask for help, with no family beside her. After arriving, she would need everyday words for the kitchen, shopping and conversation.

Three things shaped the app:

- **Instructions had to be in Hindi**, because she could not rely on English to learn English.
- **The words had to be chosen for her**, based on her trip and her kitchen, not a general course.
- **It had to help even when she could not speak**, and when the phone had no internet.

## What I did

As the product owner, I defined the need, the learner, the scope and the content, and reviewed each version. I built the app with Claude, which wrote the code and drafted the Hindi content.

- Defined the learner: a fluent Hindi reader, near-beginner in English, using an Android phone.
- Prioritized her journey, then family and small talk, home and food, and shopping.
- Chose Hindi meanings with pronunciation in Hindi script, so she can sound out a word before she can read it in English.
- Added 11 seeds, spices, nuts and dried fruits from an Indian kitchen, such as cumin (जीरा) and carom seeds (अजवाइन), and supplied photos for 10 of them.
- Released it on Firebase Hosting, with the code on GitHub.

**What she can do in the app**

| Feature | How it helps |
|---|---|
| Word cards | Show the meaning, pronunciation and an example, and read the English aloud |
| Practice | Gives quizzes of up to 8 words and repeats the ones she misses |
| Arrival questions | Rehearses what a US officer may ask, with simple replies |
| Cards to show | Fills the screen with a request in English, such as asking for a Hindi speaker |
| Offline use | Opens without internet after the first visit |

**Choices I made**

- **No account or sign-in.** She opens a link and starts. The trade-off is that her progress stays on one phone.
- **Words kept in one file.** New words can be added without changing the app's code.

## Result

- Released a working app at [learnenglish-4d970.web.app/chalo-english](https://learnenglish-4d970.web.app/chalo-english/).
- Covered 121 words and phrases across 9 topics, from airport signs to medium-level vocabulary.
- Confirmed in a test browser that lessons, quizzes, cards and photos open without internet.

She has not used the app yet, so there are no learning results to report. The next step is to watch her use it on her own phone, then check which words she remembers and whether she can find a card quickly.

---

To run, host or edit the app, see [SETUP.md](SETUP.md).
