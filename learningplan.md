# learningplan.md

This file provides guidance to Claude Code when working with Learning Plan information

## Overview

In order to create a learning plan, a user will need to set up some data if it doesn't already exist, which will be stored in their profile. The questions that shape the data are:

* Goals
    * What do you want to accomplish?
        * Options (max:1; min:1)
            * Build foundational skills
            * Prepare for certification
            * Strengthen skills you already have
            * Address a technical challenge
            * Implement a project solution
        * Describe the goals you want to achieve today?
    * What is most important for you right now?
        * Options (min:0)
            * A clear place to start
            * Advanced technical depth
            * Practical, hands-on guidance
            * Role-aligned training
            * A comparison of Red Hat solutions
* Experience Level
    * How familiar are you with Red Hat technologies?
        * Options (max:1, min:1)
            * New to this area
            * Some familiarity
            * Comfortable with the basics
            * Skilled and ready to grow
            * Address a technical challenge
    * How much training have you had in this area?
        * Options (max:1, min:1)
            * No training yet
            * Some introductory training
            * Finished a structured course
            * Applied in practice
* Your role and work context
    * Which role fits you best?
        * Options (max:1, min:1)
            * Developer
            * System Administrator
            * Architect
            * DevOps or SRE
            * Security practitioner
            * IT leader
            * Student
            * Other
        * Other role
    * What brings you here today?
        * Options (max:1, min:1)
            * Starting new projec
            * Closing a skill gap
            * Preparing for certification
            * Moving into a new role
            * Evaluating Red Hat technologies
* Your learning pace
    * What pace works best for you?
        * Options (max:1, min:1)
            * Quick, focused activities
            * Steady, structured progress
            * In-depth sessions
            * No preference
    * How frequently would you like reminders?
        * Options (max:1, min:1)
            * Regular updates
            * Weekly only
            * Only when new tasks are available
            * No reminders
* Your learning preferences
    * How do you prefer to learn?
        * Options (min:0)
            * Short videos
            * Step-by-step guides
            * Hands-on labs
            * Full courses
            * Articles and quick reads
            * Mixed formats

Claude Code should encode the questions as part of the RedHatProfile, and also create a separate ontology for Red Hat Learning Plans that can reference the profile ontology

Claude Code should create a new RedHatLearningPlan vocabulary that describes Learning Plan data and relationships. A Learning Plan has the following data:

* URL
* Title
* Tags
    * Content Type (e.g. - Product Documentation, ebook, Quick Start, Interactive tutorial, video, etc.)
    * Products (found on https://www.redhat.com/en/technologies/all-products)
    * Topics (e.g. - .NET, AI, Automation, CI/CD, Edge, Go, Quarkus, Runtimes, Serverless, etc.)
* Description

Claude Code should generate a set of 50 Learning Plans for test purposes inside a learningplan.ttl file.

Claude should then also add to the demo user profiles a RedHatLearningPlanQueue. The new properties should include progress indicator (reflecting the percentage completed, or "not started" "complete") where a user has indicated a learning plan item that they want to add to their Learning Plan Queue. Then add a page to view their learning plan queue and progress. The UI for the learning plan should have a title that links to the learning plan, tags, the description, and then a link to "Learn More" using a rh-card element.