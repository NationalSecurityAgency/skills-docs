# Dashboard and API Release Notes

This page documents high-level release notes for <external-url label="SkillTree Centralized Service" url="https://github.com/NationalSecurityAgency/skills-service" /> which encompasses the dashboard and API. 

<conditional visibilityFlag="showInstallGuide">

To obtain deployable artifacts please visit [Distributions](/dashboard/install-guide/distributions.html) page.

</conditional>

## 5.1
<release-date date="December 2026" />

<conditional visibilityFlag="showInstallGuide">

::: warning Before Upgrading to 5.1.3
If you use OAuth sign-in, review the [Version 5.1.3 Migration Guide](/dashboard/install-guide/prodInstall.html#version-5-1-3-migration-guide) before upgrading. Link verified legacy accounts before their first sign-in to preserve their roles, access, and training history.
:::

</conditional>

<span aria-hidden="true">🛠️</span> **Training administration**

- **Skills Catalog credit follows project participation.** Learners receive credit for imported skills once they visit a project’s Progress and Rankings page or earn at least one point in that project. Any eligible progress they earned on the original skills carries over automatically, even if they earned it before participating in the project.
- **[Copy questions between quizzes or between surveys](/dashboard/user-guide/quizzes-and-surveys.html#copy-questions-to-another-quiz-or-survey).** Copy one or more questions to another quiz or survey of the same type that you administer. The copies appear in their original order after the destination’s existing questions.
- **[Remove a learner’s project progress](/dashboard/user-guide/users.html#remove-a-user-from-a-project).** In the project’s **Users** area, use **Remove User** to clear a learner’s participation and permanently delete their progress in that project. The learner keeps their account, roles, and access. SkillTree records the removal under **Project → Admin Activity**.
- **[Browse large lists of shared prerequisites](/dashboard/user-guide/learning-path.html#cross-project-prerequisites).** Both sharing tables support pagination and sorting. Shared skills are hidden by default in the Learning Path **From** picker. Select **Include skills shared from other projects** to browse or search for them.
- **Review more self-report requests at once.** The approval queue now offers page sizes of 50 and 100 requests.
- **Refine SI-generated quiz questions with follow-up prompts.** The SI Assistant carries the latest answers forward as you refine a question. When you apply suggested wording to an existing matching question, its matching pairs are preserved.

<span aria-hidden="true">🎓</span> **Learner experience**

- **[Switch to a compact progress view](/training-participation/take-training.html#compact-progress-view).** Choose between **Compact** and **Expanded** views on project and subject progress pages. Project admins can set the default, and learners can choose their own default in **User Preferences**. Skills displays embedded through the Skills Client remember the learner’s choice in their browser.
- **See what’s next in your learning path.** After completing a skill or project badge, follow the [**Up Next**](/training-participation/take-training.html#continue-with-up-next) link to the next available step. If the next item is locked, the link can take you to an unfinished prerequisite.
- **Follow links in PDF slides.** Open web links and jump to other pages in the PDF directly from the slide viewer, even in full-screen mode.

## 5.0
<release-date date="October 2026" />

<conditional visibilityFlag="showInstallGuide">

::: warning Before Upgrading
Before upgrading from version 4 to version 5, review the [Version 5 Migration Guide](/dashboard/install-guide/prodInstall.html#version-5-migration-guide), including guidance on the migration from Liquibase to Flyway.
:::

</conditional>

- **[Interactive Learning Paths](/dashboard/user-guide/learning-path.html)** - Introduced an interactive, graph-based display of learning paths to help trainees track acquired and upcoming skills
- **[Fill-in-the-Blank Questions](/dashboard/user-guide/quizzes-and-surveys.html#fill-in-the-blank-questions)** - Added a quiz question type that automatically grades answers against a predefined list of correct terms configured by quiz administrators
- **[Video and Audio Downloads](/dashboard/user-guide/skills.html#video-and-audio-downloads)** - Added the ability to download video and audio files directly from the player when enabled by an administrator
- **[Markdown Editing](/dashboard/user-guide/rich-text-editor.html)** - Enhanced the Rich Text Editor to support Markdown editing alongside the existing WYSIWYG (What You See Is What You Get) mode
- **[Skill Copying](/dashboard/user-guide/skills.html#copying-skills-into-hidden-subjects)** - Added support for copying skills into hidden subjects, making it easier to prepare content before making it available to trainees
- **[Contact Project Administrators](/dashboard/user-guide/quizzes-and-surveys.html#skill-association)** - Added a Contact button to the associated skills table on quiz and survey administration pages to email administrators of projects you cannot administer
- **Software Stack Upgrades** - Upgraded Spring Boot, Spring SI, and Spring AWS
- **Database Migration Tool** - Migrated database schema management from Liquibase to Flyway
- **Bug Fixes**

## 4.6
<release-date date="July 2026" />
- **Elevated Skill Tag support to the project level** adding comprehensive management displays and display of tags on trainee's views  
  - **Administrative Improvements**
    - **Created Skill Tags page** to manage all tags across the project
    - **Launched Single Skill Tag management page** that enables administrators to manage tagged skills with this particular tag
    - **Introduced ability** to edit tag values and tag IDs
    - **Introduced user progress page** tracking all project participants advancing within a specific tag
  - **Trainee Views**
    - **Displayed tags** on the project's overview page and subjects overview pages 
    - **Implemented progress pages** for all tags across a project
    - **Provided progress page** for a single tag tracking all tagged skills progress
    - **Added tags** to the training-wide search
- **Implemented admin project-wide search** with direct navigation to skills, subjects, badges, groups, and tags
- **Implemented ability** to filter earned achievements using user tags
- **Added support** for Skill Group icons
- **Enhanced manual batch skill reporting workflow** with an ability to lookup existing users


## 4.5
<release-date date="June 2026" />

- Project and Skill Management
    * **Batch Skill Editing**: Added the administrative capability to [bulk-edit attributes](/dashboard/user-guide/skills.html#batch-skill-editing) across multiple skills simultaneously.
    * **Description Copying**: Enhanced project administration to properly handle [copying project](/dashboard/user-guide/projects.html#copy-project) descriptions.
    * **Tables in Descriptions**: Restored full formatting support for creating and configuring tables within the [Rich Text Editor](/dashboard/user-guide/rich-text-editor.html).
    * **Self-Report Approval Descriptions**: Added a toggle option to display the entire skill description directly within the [Self Reported Skills Requiring Approval](/dashboard/user-guide/self-reporting.html#approval-queue) table view.
    * **Text Editor Alignment**: Resolved clipboard HTML styling conflicts to smoothly align pasted content with the native [Rich Text Editor](/dashboard/user-guide/rich-text-editor.html).
    * **Approver Assignment Skill Filtering**: Refined the [Split Approval Workload](/dashboard/user-guide/self-reporting.html#split-approval-workload) configuration to only display skills that are actually eligible for administrative approval when assigning specialized skill approvers.
- Trainee Experience
    * **Quiz File Attachments**: Introduced file attachment support for text input answers within quizzes and surveys.
    * **Add Project Shortcut**: Introduced the `My Projects +` button directly on Project pages for seamless addition of projects to the user's dashboard.
    * **Subject Navigation**: Enhanced project page usability by making subject titles clickable links.
- Resolved various stability and performance issues to improve platform reliability.


## 4.4
<release-date date="May 2026" />
- Skill Group Enhancements
  * **Dedicated Management Page**: Created a centralized administrative view to define and manage Skill Groups and their associated skills.
  * **Progress Visualization**: Added a dedicated dashboard tracking overall user progress within a specific Skill Group.
  * **Group Migration**: Enabled administrators to [move an entire Skill Group](/dashboard/user-guide/skills-groups.html#moving-groups) and its skills to a different subject within the same project.
  * **Expanded Metrics**: Integrated Skill Group data directly into the [metrics achievement table](/dashboard/user-guide/metrics.html#project-achievements-metrics).
  * **Trainee View**: Launched a new trainee-facing [Skill Group](/training-participation/take-training.html#skill-groups) page for users to track their own skills and progress.
  * **Search Integration**: Added Skill Groups to the [skills search interface](/training-participation/take-training.html#training-wide-search) with support for direct navigation.
- Administrative Workflows
  * **[Bulk Skill Reporting](/dashboard/user-guide/skills.html#manually-report-skills)**: Added an administrative function to manually report multiple skills for multiple users simultaneously.
  * **Enhanced Request Tracking**: Upgraded the [self-report approval requests table](/dashboard/user-guide/self-reporting.html#approval-queue) to display all active requests alongside their assigned approvers.
- Resolved various stability and performance issues to improve platform reliability.



## 4.3
<release-date date="April 2026" />
- **Quiz Experience Enhancements**
  - **[Project Association Visibility](/training-participation/training-portfolio.html#quizzes-and-surveys-history)** - Enhanced My Quiz Attempts table and single attempt pages to display project associations with navigation back to the originating skill
  - **Try Again Functionality** - Added "Try Again" button on quiz-attempt pages when quizzes are failed and additional attempts remain available
- **Native Skills Filter** - Added filter to project Users pages to display only users with points from native (non-imported) skills, with toggle option to show/hide imported points and achievements
- **[Automated Email Notifications](/dashboard/user-guide/skills.html#expiration-notifications)**
  - **Expiration Reminders** - Automated email notifications to remind users when skills with daily expiration settings are approaching expiration
  - **Expiration Notifications** - Email notifications to inform users when monthly or yearly expiration skills have passed their expiration date and achievements were removed
- **Skill Page Navigation** - Added Previous/Next skill navigation buttons to the bottom of trainee skill pages for easier progression through training content
- **[Global Badge Export](/dashboard/user-guide/global-badges.html#filters-sorting-and-export)** - Implemented Excel export functionality for the Global Badge users table, including all visible columns and respecting applied filters
- **Character Limit Indicators** - Added character limit feedback for better user experience when entering plain multi-line text content
- **Bug Fixes**

## 4.2
<release-date date="March 2026" />
- **[Holistic User Progress Views](/dashboard/user-guide/users.html#overall-progress)** across all projects, quizzes, and surveys that you administer
  - Each user's overall progress is displayed across all projects, quizzes, surveys, badges, and global badges
  - Ability to easily expand a single user's progress to see details of each project and all quiz and survey attempts
  - Ability to filter and sort
  - Ability to export overall progress to Excel
- **[Global Quiz Runs Display](/dashboard/user-guide/quizzes-and-surveys.html#global-runs)**
  - Display all quiz runs across all quizzes and surveys you administer
  - Ability to export quiz attempts to Excel
- **[Global Metrics](/dashboard/user-guide/metrics.html#global-metrics)** display all projects, quizzes, and surveys that you administer
- **User-Driven Settings** added ability to exclude projects and quizzes from global user progress, global quiz runs, and global metrics
- **User Progress Display for Global Badges**
  - Depicts progress across levels and skills configured for the Global Badge
  - Ability to filter and sort
- **Quiz Questions Management Enhancement**
  - Added the ability to collapse and expand quiz questions individually or in batch
  - Making it easier to manage long questions with extensive answer options
- **User Tag Filtering**: Enhanced the project's users table with the ability to filter by user tags
- **Upgraded Spring Boot**
- **Bug Fixes**

## 4.1
<release-date date="February 2026" />
- ✨ **[SI-Powered Grading](/dashboard/user-guide/quizzes-and-surveys.html#si-powered-grading)** - Streamlined grading experience for Input Text questions using SI technology
  - Configure the SI grader with correct answers and confidence thresholds directly from question cards
  - Automatic SI grading with transparency through confidence levels and detailed reasoning
  - Manual grade-override functionality with optional user email notifications
  - Failed grading attempts are automatically retried
- **Self-Admin Removal** - Allow users to remove themselves from admin roles
- **[Approval Queue Search](/dashboard/user-guide/self-reporting.html#approval-queue)** - Search by user and skill in the "Skills Requiring Approval" table
- **[Quiz Results Review](/dashboard/user-guide/quizzes-and-surveys.html#runs)** - View correct answer counts directly in the Quiz Run table for better assessment insights
- **[Quiz Answer Visibility Control](/dashboard/user-guide/quizzes-and-surveys.html#setting-hide-answers-for-completed-quizzes)** - New quiz setting to hide answers on passed quiz attempts for better assessment integrity
- **Expanded Self-Reporting** - Self-report skills directly on Global Badges and cross-project skills on Learning Paths
- Latency improvements for user and metrics pages
- Bug Fixes

## 4.0
<release-date date="January 2026" />
- ✨ [SI-Powered Content Generation](/dashboard/user-guide/ai-assistant.html)
  - **SI Assistant Integration**: Streamline your content creation with our new SI Assistant, now available for generating high-quality skill descriptions and quiz questions
  - **Smart Quiz Creation**: Automatically generate complete quizzes for skills based on their descriptions, complete with multiple-choice questions and answers
- **Improved Learning Path Display**: Better handling of large skill sets with optimized rendering and navigation as well as full-screen display option
- **Improved Skill Navigation**: Quick access to adjacent skills with Previous and Next buttons in the Admin Skill Details page
- **Enhanced Badge Skills Table**: Added Subject and Group columns to the skills table on the Badge Skills page, providing better context and organization of skills within badges
- **Persistent Table Preferences**: User's table state preferences, including page size and sorting, are now automatically saved in the browser's local storage for a more consistent experience across sessions
- **Improved Quiz Analytics**: Added a date range filter to the Quiz Runs page, enabling administrators to easily analyze quiz attempts and results within specific time periods
- **System Improvements**:
  - Resolved various bugs and performance issues for a more stable user experience
  - Updated core dependencies and third-party libraries to their latest secure versions
  - Enhanced system security and performance through dependency updates
  - Addressed minor UI/UX inconsistencies across the platform

## Release History

### 3.X Releases

#### 3.10
<release-date date="November 2025" />
- Implemented support for [matching](/dashboard/user-guide/quizzes-and-surveys.html#quiz) question type in quizzes
  - Define terms and their matches so trainees can match items from one list with their correct matches in another list
  - Drag-and-drop functionality for matching items
- Bug Fixes
- Library Upgrades

#### 3.9
<release-date date="September 2025" />
- Implemented ability to upload, manage and display PDF slide decks in [quizzes](/dashboard/user-guide/quizzes-and-surveys.html#slide-deck-for-quiz) and [surveys](/dashboard/user-guide/quizzes-and-surveys.html#slide-deck-for-survey)
- Enhanced Metric Page with time range filters and various improvements
- Implemented warning and confirmation when switching to Point Based Levels
- Added Last Updated column to Skills Table exported data
- Upgraded Spring Boot framework
- Bug Fixes

#### 3.8
<release-date date="August 2025" />
- Implemented ability to upload and manage [PDF slide decks](/dashboard/user-guide/skills.html#slide-deck) per skill, which are presented [during training](/training-participation/take-training.html#slides) for that specific skill.
- Implemented the ability to create [Global Badges](/dashboard/user-guide/global-badges.html) that can include skills and levels from any project for which you have Admin access
- Added support for customizing [icons](/dashboard/user-guide/icons.html) for individual skills, similar to subjects and badges.
- Added ability to [require videos](/dashboard/user-guide/skills.html#achieving-skills-through-audio-video-playback) to be played multiple times for completion
- Implemented Matomo Analytics support to the SkillTree dashboard
- Added [CC field](/dashboard/user-guide/projects.html#invite-users) for project invites
- Added Last Updated column to Skills Table
- Updated locked history chart appearance and wording
- Improved Dashboard loading performance by optimizing JS resource chunking and loading 
- Upgraded Spring Boot
- Bug Fixes

#### 3.7
<release-date date="July 2025" />
- [Training-wide Search](/training-participation/take-training.html#training-wide-search) - Training-wide search functionality that enables users to quickly find and navigate to any skill, subject, or badge by name
  - The search can be activated either through a dedicated button or by using customizable keyboard shortcuts
- Ability to easily share non-catalog projects using the [share-able link](/dashboard/user-guide/projects.html#share-project)
- [Unobtrusive alerts](/dashboard/user-guide/notifications.html) - a mechanism to notify users about new SkillTree releases and features. 
  - Notifications are time-based, non-intrusive, and easily dismissed
- New filter for quiz and survey [results and metrics](/dashboard/user-guide/quizzes-and-surveys.html#results) by completion date range
- Additional help resources:
  - Added training guide help links and page-specific accessibility guide links to the help drop-down in the top right corner of the dashboard
- [Skills Display theme](/skills-client/js.html#skills-display-theme-object) improvement - ability to customize cards' semi-transparent background
- Multiple minor visual enhancements, including improved Navigation component
- Implemented maximum percentage [progress filter](/dashboard/user-guide/users.html#filters-sorting-and-export) for the users table
- Bug Fixes

#### 3.6
<release-date date="May 2025" />
- Enhanced [subject](/dashboard/user-guide/subjects.html#subject-creation-lifecycle) and [skill](/dashboard/user-guide/skills.html#skill-creation-lifecycle) creation with a hidden draft mode until fully configured
- Added audio/video support for [quiz](/dashboard/user-guide/quizzes-and-surveys.html#audio-video-for-quiz) and [survey](/dashboard/user-guide/quizzes-and-surveys.html#audio-video-for-survey) questions
- Implemented context-aware contact system:
  - Admin pages: Direct to support page
  - Progress & Ranking: Project-specific contact form
- Accessibility Improvements
  - Added keyboard shortcuts for skill page navigation during training
  - Added hierarchical headings for screen reader navigation
- Improved quiz access from skill overview Self Report card
- Major Upgrade of font awesome icon set adding over 1,000 new icons
- Various bug fixes

#### 3.5
<release-date date="March 2025" />
- [Quiz Answer Hints](/dashboard/user-guide/quizzes-and-surveys.html#answer-hints)
  - Implemented the ability to configure helpful answer hints for quizzes, which are displayed next to the question during the quiz.
  - Added an option to only show answer hints on subsequent quiz retakes.
- [Audio Skills](/dashboard/user-guide/skills.html#audio-video) 
  - Introduced the ability to upload and configure audio for skills
  - Skills can be configured to require audio completion for achievement
- Added a new quiz setting, [Display Quiz Description During Quiz](/dashboard/user-guide/quizzes-and-surveys.html#setting-display-quiz-description-during-quiz), which, when enabled, displays the quiz description while the quiz is being taken.
- Added validation for Video Captions WebVTT format
- Upgraded Spring Boot
- Upgraded PrimeVue and TailwindCSS libraries 
- Bug Fixes


#### 3.4 
<release-date date="February 2025" />
- Enhanced display of Learning Path when Badges have a lot of skills, therefore enabling users to better understand skills with configured prerequisites.
- Implemented an optional quiz setting to [only include incorrect questions on retake attempts](/dashboard/user-guide/quizzes-and-surveys.html#setting-limit-retake-to-incorrect-questions)
- Improved badge display card to indicate how many badges are available
- Bug Fixes

#### 3.3
<release-date date="January 2025" />
- Ability to [archive and restore users](/dashboard/user-guide/users.html#users-archive) in batch or individually, with archived users excluded from project visualizations, metrics, and tables
- Ability to copy training profile components between projects
  - [Batch skill definition copying](/dashboard/user-guide/projects.html#copy-skills-to-another-project) from one project to another
  - [Copying subject definitions](/dashboard/user-guide/projects.html#copy-subject-to-another-project), including all skills, from one project to another
- Trainee achievement celebrations with congratulatory messages displayed throughout training displays when levels, badges, and skills are achieved
  - Added [project configuration option](/dashboard/user-guide/projects.html#setting-hide-achievement-celebration) to disable achievement celebrations
- Enhanced Project Deletion Protection
  - Clear warning of permanent removal of users and definitions
  - Requirement for multiple administrator acknowledgments before removal
  - New project setting: [Project Deletion Protection](/dashboard/user-guide/projects.html#setting-project-deletion-protection) to prevent deletion when enabled
- Introduced "Points First Earned" column on users table for project, subject, skill, and badge administrative pages
- Self Reported skills enhancements
  - Feedback provision to users when approving self-reported skills
  - Historical display of self-reporting requests and responses
  - Trainee access to submitted justification for self-reported skills
- Skills Group usage improvements
  - Enhanced skill page display with group name and description
    - Group name/description display can be [disabled/enabled by project administrators](/dashboard/user-guide/projects.html#setting-hide-group-info-on-skill-pages)
  - Ability to collapse and expand all Skills Groups, with expansion state persisted in browser local storage
- Embedded video resizing
  - Administrator configuration of default [video](/dashboard/user-guide/skills.html#videos) size
  - Trainees can resize videos, and their personalized configurations are automatically persisted in the browser's local storage
- Enhanced the [result object](/skills-client/endpoints.html#endpoint-result-object) returned by the [Report Skill Endpoint](/skills-client/endpoints.html#report-skill-event-endpoint) to include information about the earned and available points for the skill.
- Improved terminology for Quiz and Survey Choice questions


#### 3.2
<release-date date="November 2024" />
- Introduced the ability to manage project and quiz administrators in [groups](/dashboard/user-guide/admin-groups.html).
  - The new approach allows for simple creation and management of Admin Groups.
  - Admin groups can easily be assigned to multiple projects and/or quizzes.
- Introduced a brand-new quiz question type: `Input Text` with a comprehensive grading mechanism.
  - Quiz administrators can now add `Input Text` type of questions that require test-takers to compose text answers.
  - `Input Text` questions are then graded by quiz administrators to either make the answer correct or wrong.
  - SkillTree emails grading requests and grading results; administrators have an option to unsubscribe.
- Added visualization of completed surveys and passed/failed quizzes.
  - Displayed the history of current users' taken quizzes and completed surveys on the Progress and Ranking pages with the ability to drill down into a specific attempt.
  - Implemented a new card providing a simple quizzes and surveys count on the home page.
  - When a quiz or a survey is associated with a skill, added the display of the answer for passed quizzes and completed surveys directly on the skill page.
- Added the ability to copy a quiz or a survey.
- Added the ability to copy quiz or survey questions.
- Further enhanced the User Transcript export to show when a skill was achieved and, in the case of approval-based skills, who the approver was.
- Bug Fixes
- Upgraded libraries


#### 3.1
<release-date date="September 2024" />
- Introducing Data Export Capability for Project Admins: Easily export key data into Excel format, including:
  - [Users' Progress Table](/dashboard/user-guide/users.html): Track current progress in a tabular format
  - [Project Metrics Achievements](/dashboard/user-guide/metrics.html#project-achievements-metrics): View achievements in a clear and organized table
  - [Project Metrics Skills](/dashboard/user-guide/metrics.html#project-skills-metrics): Analyze skills data in a concise table format
  - [Skill Definitions](/dashboard/user-guide/skills.html#skills-definition-export): Access detailed skill definitions in a downloadable table on the subject page
- User Training Transcript Export: Now, users can easily export their current training transcript to PDF format.
  - Additionally, project admins have the ability to [export transcripts for any user](/dashboard/user-guide/users.html#individual-user-skills-display) who has made progress in the project, providing greater flexibility and convenience for managing training records.
- Quiz and Survey Enhancements:
  - Multi-Attempt Capability: A new property allows users to take [surveys](/dashboard/user-guide/quizzes-and-surveys.html#setting-allow-retakes-after-completion-1) or [quizzes](/dashboard/user-guide/quizzes-and-surveys.html#setting-allow-retakes-after-completion) multiple times, with accurate tracking and presentation of metrics.
  - [Detailed Feedback](/dashboard/user-guide/quizzes-and-surveys.html#quiz-settings): A new quiz option provides users with detailed feedback on failed attempts, showing correct and incorrect questions and answers to help them learn and improve.
- [Visual Learning Path Representation](/dashboard/user-guide/learning-path.html#learning-path): Enhanced the Learning Path graph to showcase the skills associated with each badge, providing a more intuitive visual representation of the Learning Path.
- Skills Progress: Skills Display now has a new progress bar on project and subject pages which visualizes the number of completed skills, providing a clear and concise snapshot of user progress.
- [Bulk Skill Event Deletion](/dashboard/user-guide/users.html#performed-skills): Now, you can easily select and delete multiple performed skill events in bulk.
- Project Preview: You can now preview projects directly from the Projects Catalog without having to add them to your My Projects list first.
- Direct Project Removal: You can now remove projects directly from your My Progress view without having to navigate to other screens.
- Improved Admin Activity Tracking: We now record a new Admin Activity event when an expiring project is canceled from expiring, providing better visibility into administrative actions.
- Enhanced Upgrade-In-Progress: Our Upgrade-In-Progress feature now supports S3 for storing and replaying Write Ahead Log (WAL), ensuring a more seamless upgrade experience.
- Customizable Dashboard Access: You can now optionally enable dashboard access limitations, restricting access to the admin portion of the dashboard.
- Dependency Upgrades: Upgraded to the latest versions of Spring Boot and ApexCharts, ensuring our platform remains secure and up-to-date.
- Bug Fixes: Addressed several bugs to improve overall performance and stability

#### 3.0
<release-date date="July 2024" />
- Upgrade to dashboard and skills-display UI to Vue 3
- Added [Dark Mode](/dashboard/user-guide/settings.html#setting-dark-mode)
- Bug fixes

### 2.X Releases

#### 2.12
<release-date date="Dec 2023" />
- Added First Name and Last Name columns to users table and Invites Pending Acceptance table
- Upgraded spring boot to v3.1.6
- Bug Fixes and Improvements

#### 2.11
<release-date date="Oct 2023" />
- Added new project admin view to visualize history of expired skill achievements
- Display when a skill expired on the Skills Display
- Removed tracking of "Skill Events" from Admin Activity
- Migrated dashboard to use skills-client-js
- Upgraded spring boot to v3.1.4
- Bug Fixes

#### 2.10
<release-date date="Sep 2023" />
- Added the capability to set a time limit for quizzes.
  - If a time limit is set, users will have a specific duration to complete the quiz. If they exceed the time limit, their attempt will be marked as 'Failed'.
- Introduced the option to motivate users by expiring skill achievements.
  - Project administrators can configure the number of days after which a skill achievement expires.
  - Trainees are given ample opportunity to retain their achievements.
- Enhanced the loading indicator for uploading large videos.
- SkillTree Dashboard now tracks and visualizes all administrative changes made to projects and quizzes.
  - Administrators' activities are displayed on project and quiz pages, showing any modifications made to them.
  - Admin activity can be filtered by user, action, and the item that was modified.

#### 2.9
<release-date date="August 2023" />
- Videos in SkillTree
  - Added support for uploading and hosting videos and integrated with skill's display and video-based skill achievements
  - During configuration of a video added a clear indicator whether this skill is achievable via watching the video (`self-report=video`)
  - In addition to watching a video to earn skill's points users are now also allowed to earn the skill's achievement by reading its transcript
- Quiz and Survey Improvements
  - Ability to present quiz questions and/or answers in a random order
  - Ability to have random quiz questions chosen for each quiz attempt
  - Added new survey star-based rating question type
- Implemented ability to expire a skill on a specific date based on the configured re-occurring time period

#### 2.8
<release-date date="July 2023" />
- Added ability to embed [training videos](/dashboard/user-guide/skills.html#videos) into skill's description
- Added ability to [achieve skill](/dashboard/user-guide/skills.html#achieving-skills-through-audio-video-playback) based on watching embedded video
- Added [bonus award](/dashboard/user-guide/badges.html#bonus-award) feature to create more competitive aspect to badges

#### 2.7
<release-date date="June 2023" />
- Ability to [add multiple skills to a Badge](/dashboard/user-guide/badges.html#adding-multiple-skill-to-a-badge) 
- Implemented shortcuts for all the [Description Editor's](/dashboard/user-guide/rich-text-editor.html) features
- Bug Fixes

#### 2.6
<release-date date="May 2023" />
- Implemented ability for admins to configure a Learning Path using skills and badges as prerequisites for other skills and/or badges
- Added ability to filter the users tables by a user's completion percentage
- Implemented a new look-and-feel for Progress & Ranking landing page
- Removed "Discoverable" and "Manage My Projects" to consistent usage of "Projects Catalog"

#### 2.5 
<release-date date="April 2023" />
- Implemented Quiz and Survey result displays with the metrics for questions and answers
- Enhanced Quiz/Survey runs with user metrics
- Improved skill filter on Skills Display to include all self report types (Approval, Honor System, Quiz and Survey)
- Added ability to contact project's administrators from `Manage My Projects` page (aka. projects catalog)
- Implemented extra level of resiliency to preserve quiz and question attributes (ex. description) by utilizing Browser's IndexedDB storage

#### 2.4
<release-date date="March 2023" />
- Added ability to create and manage [Quizzes and Surveys](/dashboard/user-guide/quizzes-and-surveys.html) and seamlessly administer by associating to the Skills or by running independently
  - Association of a `Quiz` or a `Survey` to an existing skill requires successful completion of that Quiz/Survey in order to earn the skill and its points
  - `Quiz` supports _Single Choice_ and _Multiple Choice_ questions
  - `Survey` supports _Single Choice_, _Multiple Choice_ and _Text Input_ questions
  - A `Quiz` supports the following configurations
    - Number of questions required to pass a quiz
    - Maximum number of attempts
  - Quizzes and Surveys seamlessly integrate with the majority of SkillTree's existing features including Skills Catalog and Badges
- Using the [Description Editor](/dashboard/user-guide/rich-text-editor.html) added ability to attach files to descriptions including Subjects, Skills and Badges
  - Upload is only allowed for the supported file types which by default includes `.pdf`, `.xlsx`, `.docx`, and `.pptx` extensions
- Added ability to change the font size in the [Description Editor](/dashboard/user-guide/rich-text-editor.html)
- Added ability to attach documents and screenshots with a self-report approval request
- Enhanced Project's Skills Metrics to display Skills Tags and to allow filtering by Skill Tags
- Added ability to display user-tag-based metrics on subject and skill pages
- Implemented extra level of resiliency to preserve skill/badge/project/subject attributes (ex. description) by utilizing Browser's IndexedDB storage
- Added `Navigate to the top` button that allows users to easily scroll to the top of a lengthy page
- On the badge page, added `Live` status and, if applicable, a `Go Live` button


#### 2.3
<release-date date="Dec. 2022" />
- Ability to **split self-approval workload** between multiple Approvers or Admins
  - An approver can be assigned to handle requests from specific users
  - An approver can be assigned to approve specific skills
  - An approver can be assigned to approve users that have a certain user tag and/or that tag starts with a certain value
  - Ability to designate a fallback catch-all approver
- **Custom skill tags** - a new lightweight facet to categorize and group skills
  - Project admins can create custom tags and attach them to skills
  - Skill tags are visualized in the Skills Display to give users consuming the training another way to comprehend, categorize and filter skills
- Enhanced skill's ``Post Achievement Metrics`` to show a table for the users that continued to utilize the feature after achieving the skill
  - Ability to toggle between users that ``Continued Using`` vs. ``Stopped Using``
- Enhanced Dashboard's gamified training - updated descriptions, added new skills and created 6 new badges!
- Added ability to clear all the skill events for a user
  - The action effectively removes the user from that project and all of its views

#### 2.2
<release-date date="Nov. 2022" />
- Added a full-featured [Rich Text Editor](/dashboard/user-guide/rich-text-editor.html) to create and manage descriptions for skills, subjects, groups, badges and projects
  - Supports an array of features including headings, copy-and-paste, blockquotes, tables, links, and much more...
  - Supports inserting, uploading and copy-and-pasting images
- Implemented new [Project Approver Role](/dashboard/user-guide/projects.html#access)
  - approve and deny Self Reporting approval requests while only getting a read-only view of the project
- *Skills Display:* show that a skill belongs to a badge on the Subject's and Skill's pages
  - allow users to easily navigate to the badge
- *Skills Display:* Added ``Belongs to a Badge`` and ``Pending Approval`` filters to the skill's filters
- *Skills Display:* Improved look-and-feel of the skill filters
- Remember last sort order on tables
  - the latest sort selection is stored in browser's local storage
- For Private Invite Only projects implemented ability to [manage invites pending acceptance](/dashboard/user-guide/projects.html#manage-invites-pending-acceptance)
  - show invites pending acceptance
  - allows to revoke, remind and extends invites 
- Bug Fixes

#### 2.1
<release-date date="Sep. 2022" />
- Ability to [contact project admins](/dashboard/user-guide/progress-and-ranking.html#contact-project-admins) directly through the SkillTree Dashboard
- Ability to configure a project description which is then visualized in the Dashboard and optionally in the Skills Display
- Ability to [share discoverable projects](/dashboard/user-guide/projects.html#share-project) via a share-able link
  - When users visit the link they are directed to the project AND the project is automatically added to My Projects
- Visualize users' progress on the users table (% and progress bar)
- Ability to always show group's description on the Subject page in the Skills Display 
- Ability to navigate to the next and the previous skill directly from the Skill page in the Skills Display 
- On the Skills Display Subject page show  a``Last Viewed`` indicator next to the latest visited skill
  - A button that enables users to easily jump to the last viewed skill
  - Application auto scrolls to the latest viewed skill when navigating from the Skill to the Subject page 
- Improved Help Urls to allow non-encoded spaces

#### 2.0
<release-date date="August 2022" />
- [Invite-Only / Private Project](/dashboard/user-guide/projects.html#setting-project-discoverability) - Progress and Ranking pages can only be accessed by users who have been invited to join the project and who have accepted the invite, any other user attempting to access the project will receive an ``Access Denied`` error
- [Copy Project Definition](/dashboard/user-guide/projects.html#copy-project) - use an existing Project as a template - copy its training profile (subjects, skills, badges, etc..) into a brand-new project.
- [Move Skills](/dashboard/user-guide/skills.html#moving-skills) between subjects and groups in the same project.
- Project-level capability to [customize certain labels](/dashboard/user-guide/projects.html#setting-custom-labels) on the Skills Display components
- Optionally require the comment/justification for self-report skills
- When old client lib is being used, display a record on the [Issues](/dashboard/user-guide/projects.html#issues) page that suggests upgrading
- Send notification email when root and project admins are added


### 1.X Releases

#### 1.12
<release-date date="July 2022" />
- [Same Project Skill Reuse](/dashboard/user-guide/skills.html#same-project-skill-reuse) - a feature that facilitates the re-use of skills in the same projects 
- Ability to unsubscribe to self-report approval requests emails
- Accessibility improvements
- Bug Fixes

#### 1.11
<release-date date="June 2022" />
- Accessibility improvements
- Bug Fixes

#### 1.10 
<release-date date="June 2022" />
- Ability to export Skills to the Catalog that are defined under a Skill Group
- Ability to import Catalog Skills into a Skill Group
- Added Removal Safety Check dialog to projects, subjects and badges
- Simplified how Skill Groups are stored and managed
- Accessibility improvements
- Bug Fixes

#### 1.9 
<release-date date="Apr. 2022" />
- Implemented [Skills Catalog](/dashboard/user-guide/skills-catalog.html), a feature that facilitates the re-use of skills across projects:
  - Skills can be exported to the Catalog which makes those skills available for re-use in other projects. 
  - Once exported to the catalog, those skills can be easily imported into other projects as a read-only skill. 
  - As skill occurrences are reported to the original project they are also automatically propagated to the imported skills within other projects.
  - Changes to the original skill (ex. description, occurrences) are automatically synchronized to all the imported skills as well. 
- Added resilient and distributed asynchronous job execution framework
- Enhanced profiling printing thresholds to be configurable per-endpoint

#### 1.8 
<release-date date="Nov. 2021" />
- Implemented Skills Groups - brand new way to define and manage skills
  - Ability to group 2 or more skills under a group
  - Group has a name and a description and its own progress
  - A group can be configured with partial skill requirements (ex. 2 out of 5 skills are required to achieve this group)
  - Groups are managed via Dashboard and visualized in the Skills Display embeddable component and Progress and Ranking views. 
- Added project-level customization for the term ``Level`` in the Skills Display embeddable component and Progress and Ranking views
- For a project, added ability to search and navigate directly to a skill across all the subjects
- Made the email body expandable for Contact Users and Contact Admins pages
- Improved usability of self-report skill request and rejection messages
- Added ability to modify project's level requirement for a Global Badge 
- Bug fixes

#### 1.7
<release-date date="Sep. 2021" />
- Implemented store and display of approval history for self-report skills
- Added ``Badges`` display for ``Progress and Ranking`` views
  - shows all global badges and project badges within the customized ``My Projects`` 
  - displays earned and available badges as well as current badge progress
- Bug fixes      

#### 1.6 
<release-date date="Aug. 2021" />
- Added ability to drag-and-drop projects, subjects and badges in order to arrange their display order
- New project ``Contact Users`` page that enables project administrators to send emails to all or a sub-set of the project's user base
  - Ability to contact users based on project/subject level achievement or specific skill/badge achievements
  - Supports markdown for the body of the email
- New ``Contact Admins`` page 
  - Only available to users with the ``ROOT`` access role
  - Email all project administrators 
  - Supports markdown for the body of the email
- Redesigned ``Progress and Ranking`` views
  - Empowered users to customize the projects displayed to only those of interest to the user
  - Added drag-and-drop ability to arrange project cards
  - Navigation within Skills Display component is now reflected in the dashboard's breadcrumb navigation bar
- Added ability to theme Skill Display's title card
- Added ability to assign tags to users and to generate metrics/charts based on those tags
- Bug fixes

#### 1.5
<release-date date="Jun. 2021" />
- Implemented Leaderboard in the SkillsDisplay views
  - Displays ``Top 10`` users OR ``10 Around Me`` users
  - Users can Opt-Out in the Dashboard Settings from Leaderboard participation
  - Administrators can Opt-out all of the project administrators from Leaderboard participation 
- Added SkillTree brand to the title section of the SkillsDisplay component
- Added breadcrumb to the title section of the SkillsDisplay component
- Implemented ability to configure User Agreement for dashboard users; when configured, User Agreement is presented at first login. Changes to User Agreement will cause it to be re-displayed to any users who accepted the previous version.
- Implemented workflow to remove unused projects
  - (1) discover unused, (2) notify administrators (3) remove if action is not taken
- Improved look-and-feel for projects, subjects and badges, navigation, and metrics cards
- Improve admin's projects page display and latency to better handle many projects per user
- Improve usability of initiating an edit of an item (project, subject, skill or badge)
- Ability to copy an existing skill
- Bug fixes and CI improvements
 

#### 1.4
<release-date date="Apr. 2021" />
- implemented ``Progress and Ranking``page  - *new default* landing page
  - visualize user's progress and ranking across all of the integrated projects
  - provide capability to drill down to each project and view its ``Skills Display`` 
  - added the ability to customize landing page per user between ``Progress and Ranking`` and the original ``Project Admin`` view
  - project admin can place the project into production mode via the ``Settings`` page which will then display that project on the ``Progress and Ranking`` page  
- added ``Self Reporting`` capability
  - ``Skills Display`` presents an "I did it" button for skills with self-reporting enabled
  - project admins can configure self reported skills as either ``Honor System`` or ``Requires Approval``
  - implemented new ``Self Report`` project page to manage approval requests
  - email notifications are sent when points are requested, approved, and rejected
- implemented accessibility testing and drastically improved accessibility compliance
  - automated accessibility score generated on every push to master and prominently displayed on GitHub
- added storage of ALL user events related to a skill id, whether applied or not
  - updated metrics to utilize ALL events
  - added ``Post Achievement`` metrics to depict whether a skill is utilized after achievement
- created new ``Issues`` project page; exposed errors when a *skill id* is reported that does not exist in the project's definition
- added ability to configure custom email html header and footer in the dashboard's settings
- added ``Admin`` stamp in the header to clearly indicate when using Administrative portion of the dashboard
- implemented additional ``Skills Display`` component theme options
- replaced vue-table-2 with the vue-bootstrap Table Component

#### 1.3 
<release-date date="Dec. 2020" />
- Revamped project-level and cross-project visualizations and metrics
- Updated Logo
- Enhanced look-and-feel of the dashboard application
- Added full OAuth support for the SkillTree platform (dashboard as well as client libraries)
- Added ability for dashboard's administrators to pin and unpin projects
- Upgraded maven and npm dependencies
- Number of minor bugs fixed
- Corrected so that achievements are awarded on the date of the last qualifying event
- Visualized achieved levels on the points' timeline metric within Client Display
- Added CI workflow that runs skills-service tests using 2-way PKI 
- Added CI workflow that runs skills-service tests against RabbitMQ stomp broker 
- Added CI workflow that runs skills-service tests with OAuth setup

#### 1.2 
<release-date date="Sep. 2020" />
- Implemented extensive GitHub Actions Continuous Integration (CI)
- Enhanced websocket based notifications - alert users of previously non-notified achievements when user starts a session for an application that utilizes skill-client libraries (ex. event listeners)
- Improved back button behavior when users drill down within display component then navigate away from the page hosting the display component and finally returns to the component and uses the back button.
- Introduced Badge's life-cycle (create -> configure -> go live) for project-based and global badges.
- Added ability to customize footer and header in the dashboard
- Implemented process to publish jar-based releases to GitHub
- Implemented process to publish docker images to DockerHub
- Implemented password reset feature
- Enhanced Markdown support in the Dashboard and Skills Display applications
- Improved directory structure of skills-service project and renamed its runtime artifact
- Added support to store HttpSession in Redis
- Added numerous new tests, fixed multitude of bugs and and improved overall stability
