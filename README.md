# IU-DOCC-Project-Design-Thinking

[![Continuous Integration (Node.js)](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/ci.yml/badge.svg)](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/ci.yml)
[![Dependabot Updates](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/dependabot/dependabot-updates/badge.svg)](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/dependabot/dependabot-updates)
[![Copilot Coding Agent](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/copilot-swe-agent/copilot/badge.svg)](https://github.com/marcelfrey29/IU-DOCC-Project-Design-Thinking/actions/workflows/copilot-swe-agent/copilot)

> [!CAUTION]
> The purpose of this project is to have a working UI prototype for user testing and collecting early feedback.
> **This application is NOT intended for production use and doesn't fulfill my own quality requirements in terms of code quality and security**!
>
> <details>
> Vibe Coding with only basic checks was used to build the app. 
> The only goal was to have a working UI to showcase the main application features.
> German was used as the language because the application will be tested by German users in Germany and a good prototype should fit the user. 
> The application has a set of default data and simulates the view of a single user. 
> The entire application state is held in-memory and is not persisted between reloads.
>
> If you are interested in projects I built myself, have a look at [my other repositories](https://github.com/marcelfrey29?tab=repositories).
>
> </details>

## Group Companion

Group Companion is a mobile app that helps user groups plan, book, and share memories from visits to attractions.
The app was rapidly prototyped for user testing, early feedback, and assumption verification using Vibe Coding and GitHub Copilot.

- [x] Single Page Application (**React**, **Next.js**, **HeroUI**, **TypeScript**)
- [x] **Application Prototype** built via **Vibe Coding** and **GitHub Copilot**
- [x] Collect real User Feedback
  - [x] Verify Assumptions
  - [x] Collect Feedback early
  - [x] User Testing with a working application

![Demo of Group Companion](docs/assets/demo.png)

## Features

- **Group Management**: Create and manage groups, invite members, coordinate activities
- **Attraction Catalog**: Browse and search attractions across Germany with filters and ratings
- **Idea Store**: Collaboratively suggest, vote on, and plan group visits
- **Event Planning**: Schedule activities, track RSVPs, and manage participation
- **Memory Sharing**: Upload photos and notes to preserve shared experiences
- **Gamification**: Earn badges for group participation and completed visits

## Run the Prototype

```bash
# Run development server (slow)
npm run dev

# Create optimized production build and start it (fast)
npm run build && npm run start
```
