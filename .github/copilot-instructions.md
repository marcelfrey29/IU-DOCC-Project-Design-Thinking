# GitHub Copilot Instructions

## Project Overview

This project is used to prototype a new application so that users can provide feedback early in the development process.
Quick iterations and user feedback are prioritized to refine features and usability. Usability and user-centeredness are key goals.

**Full functionality is not required, a working application dummy is sufficient: This means the UI must be polished and clean. Functionality needs to be "mocked" and no state needs to be persisted outside the current session.** Therefore, no backend or database is required; all data can be stored in-memory for the duration of the session.

The final application has two user perspectives: Users and Attraction Owners. This prototype focuses on the User perspective only.

The application is called **Group Companion** and should support user groups in planning and enjoying visits to attractions together.
It's all about bringing people together in the real world. Users can create groups, invite friends, and collaboratively plan visits to attractions like amusement parks, museums, or festivals. Booking attractions is directly possible. In addition, the app allows the capturing of memories through photos and notes, which can be shared within the group. This can be used to look back on the experience and plan future visits.

**The application will be tested in Germany, so the UI should be in German. All examples should also be located in Germany.**

### Key Features

- **Group Management**: Users can create and manage groups, invite friends, and coordinate plans.
- **Attraction Catalog**: Users can browse and search for attractions based on location, interests, and group preferences.
  - Attraction Owners can create and manage their attraction listings.
  - Users can book tickets directly through the app and/or reserve time slots.
- **Idea Store**: Each group has an idea store where members can suggest attractions to visit, vote on ideas, and finalize plans based on group consensus.
  - This list can include attractions from the Attraction Catalog or custom suggestions.
  - Members can add attractions to the idea store, comment on suggestions, and vote to prioritize options.
- **Planning Tools**: Integrated tools to help groups coordinate logistics, such as calendars.
  - Members can choose an activity date and time that works for everyone.
  - The tools suggest optimal dates and times based on member availability and attraction operating hours.
  - Voting mechanisms help finalize plans democratically.
- **Memory Sharing**: After the visit, users can upload photos, write notes, and share experiences within the group.
  - A shared gallery and timeline feature allows members to relive the experience together.
  - Memory-Notifications can be sent to group members on anniversaries of their visits.
- **Meeting Motivations**: The app can suggest attractions and activities based on group interests, past visits, and trending options.
  - Personalized recommendations help groups discover new experiences tailored to their preferences.
  - Set group goals (e.g., "Visit 5 new museums this year") and receive suggestions aligned with these objectives.
- **Gamification**: To enhance user engagement, the app includes gamification elements such as badges, leaderboards, and rewards for active participation and successful group visits.
  - Badges for achievements like "First Group Visit", "Top Contributor", or "Memory Keeper".
  - Badges for reaching group goals or frequent visits to attractions.
  - Badges for exploring new types of attractions.

### Personas

Here are some example personas for the target users of the application. Keep in mind that these are just examples to guide development and design decisions. In addition, the fourth persona represents an Attraction Owner, which is out of scope for this prototype but may be useful for future development.

##### Alex Rivers

- Role: Urban Explorer & Digital Native
- About:Alex is an adventurous digital-native who loves exploring new activities and places. Always on the go, he's constantly looking for new experiences and wants to bring friends along on his next adventure.
- Age: 29
- Location: Seattle, WA
- Goals
  - Find exciting new activities to try
  - Get friends to join in on adventures
  - Plan outings quickly and easily
- Challenges
  - Hard to coordinate schedules
  - Often ends up going solo
  - Keeping track of ideas and memories

##### Emily Carter

- Role: Group Organizer & Social Planner
- About: Emily is an outgoing digital-native who is active in multiple groups and regularly organizes meetups. She finds herself planning the same kind of activities each time and wants to bring fresh and fun ideas to her groups.
- Age: 28
- Location: Austin, TX
- Goals
  - Gather interesting ideas for group activities
  - Make each meetup unique and exciting
  - Easily plan and organize fun outings
- Challenges
  - Activities often feel repetitive
  - Keeping track of different group's plans
  - Struggle to come up with new ideas

##### Katie Miller

- Role: Social Butterfly & Group Organizer
- About: Katie is a social butterfly who is part of multiple groups that meet regularly.
  She's the planner in her circles but is getting tired of doing the same activities over and over, looking for ways to keep group outings fun and fresh.
- Goals
  - Discover and suggest new and exciting activities for group outings
  - Keep all her group meet-ups fun and engaging
  - Easily organize plans for each group
- Challenges
  - Groups often default to the same old activities
  - Struggles to find fresh and fun ideas
  - Spends a lot of time coordinating plans

##### Tom Reed

- Role: Climbing Park Owner
- About:Tom is a mid-aged climbing park owner who is passionate about outdoor activities. He wants more groups to discover his climbing park and is often frustrated when people sign up but don't show. He needs a secure way to handle payments and ensure commitment.
- Age: 45
- Location: Portland, OR
- Goals
  - Attract more groups to his climbing park
  - Ensure people who sign up actually show up
  - Safely handle payments and bookings
- Challenges
  - No-shows lead to lost revenue and frustration
  - Keeping his bookings organized and secure
  - Needs a reliable payment system

### Mobile-first Approach

The application should be designed with a mobile-first approach, ensuring an optimal user experience on smartphones. The interface must be intuitive, (responsive), and easy to navigate on smaller screens, prioritizing essential features for on-the-go usage. Tablets and desktops are out of scope for this prototype.

## Development Environment

### Dev Container

The project runs in a containerized development environment to ensure consistency across different setups.

- Node.js 24.12 (Debian Bookworm)
- Configuration: [.devcontainer/devcontainer.json](../.devcontainer/devcontainer.json)
- To rebuild: use VS Code's "Dev Containers: Rebuild Container" command

### Project Setup and Technologies

The project uses the following technologies and tools:

- **TypeScript** is used as the primary programming language for type safety and modern JavaScript features.
- **npm** is used as the package manager for managing dependencies and scripts.
- **React** for building the user interface with reusable components
- **Next.js** as the React framework and routing
- **HeroUI** as the component library
- **Tailwind CSS** for styling and layout

As this is a prototype, we use client-side rendering only. No backend or database is required; all data can be stored in-memory for the duration of the session. In addition, no authentication or user management is needed. Finally, no tests are required for this prototype.

This projects uses a best-practice project setup with a clear folder structure, linting, and formatting.

### Git Workflow

Git is used for version control with the following conventions:

- **Branching**: All development is done on feature branches created from `main`. Merges to `main` are done via pull requests.
- **Before making a commit**: Ensure code is formatted (`npm run format`) and can be built (`npm run build`).
- **Commit Messages**: Follow Conventional Commits specification for clear and consistent commit messages.
  - Add a scope if applicable: `chore(deps): description`
  - Prefer the following types:
    - New Features: `feat: description`
    - Bug Fixes: `fix: description`
    - Chores/Dependencies: `chore: description`
    - Refactoring: `refactor: description`
    - Performance Improvements: `perf: description`
    - Security Fixes: `sec: description`
- **Keep branches small and focused** to make reviews easier.
- **Pull Requests**: Use descriptive titles and link to relevant issues. Request reviews from team members.
