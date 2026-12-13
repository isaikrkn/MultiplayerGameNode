# Closed Testing Checklist — Google Play

## Important requirement to verify
For new personal developer accounts, Google Play has required a closed
test with **at least 12 testers opted in for 14 continuous days** before
you can apply for production access. **Verify the current rule in Play
Console when you create the account** — Google has changed these numbers
before (it was 20 testers originally, later 12). Do not rely on this note
alone.

## Before the test
- [ ] Google Play developer account created (US$25 one-time) and identity verified
- [ ] Signed AAB built (see README) and uploaded to a Closed testing track
- [ ] Store listing complete (see google-play-listing-en.md)
- [ ] Privacy policy URL live (host www/privacy.html, e.g. GitHub Pages)
- [ ] Data safety form filled: no data collected (update if ads added)
- [ ] Content rating questionnaire completed
- [ ] Target audience / ads declarations set (no ads in v1)

## Recruiting 12+ testers
- [ ] Friends/family with Android phones (they must opt in via the test link)
- [ ] Indie communities: r/playmygame, Discord servers, itch.io page
- [ ] Aim for 15–20 recruits so dropouts don't break the 12-tester minimum
- [ ] Testers must stay opted in the full 14 days — remind them not to leave

## During the 14 days
- [ ] Collect feedback: Do they understand controls without explanation?
      Do they reach Level 2? Do they replay? Where do they die/quit?
- [ ] Fix crashes; each new build goes to the same closed track
- [ ] Watch Play Console pre-launch report and crash/ANR stats
- [ ] Keep a simple log: tester count per day (must stay ≥12)

## After the test
- [ ] Apply for production access in Play Console (answer Google's
      questions about your test and feedback)
- [ ] Prepare production release: final AAB, screenshots, feature graphic
- [ ] Plan launch: trailer shorts (TikTok/Reels/Shorts), share web demo link
