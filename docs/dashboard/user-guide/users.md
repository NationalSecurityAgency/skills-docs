# Users

This section describes different types of dashboard users and their corresponding roles and permissions. 
It will also touch on access management, and a way to view the Skill Display through your users' eyes.  

## Project's Users

### User Progress Table

Open **Project → Users** to see who is participating in your project and how far they've progressed. Learners can appear in this table and its Excel export with **0 points** after opening the project's **Progress and Rankings** page. A project visit alone does not add a learner to the progress tables for individual subjects, skills, or badges.

- **User:** The learner's ID and name, when available.
- **Progress:** The learner's total points, overall percent complete, and current level.
- **First Seen:** The earliest date SkillTree has for the learner in this project. When both dates are available, SkillTree uses the earlier of the recorded participation date and the earliest retained earning date. In Excel, this column is **First Seen (UTC)**.
- **Points Last Earned:** When the learner most recently earned points. The table and export show **N/A** when there is no earning date.

![User Progress Table](../../screenshots/admin/component-user_progress_table.png)

#### Filters, Sorting and Export

- Use **User Filter** to find learners by ID, first name, or last name.
- Use **User Progress** to set a minimum and maximum completion percentage.
- Click a column header to sort by that column.
- Click **Export** in the top right to download the table data to Excel. The export respects your current filters.


### Users Archive 

Users can be archived and restored in batches or individually. Archived users are excluded from project visualizations, metrics, and tables.

To archive a user, follow these steps:

- Navigate to the Users page under a project.
- Select one or more users in the users table.
- Click the Archive button.

![component-users_table_ready_to_archive.png](../../screenshots/admin/component-users_table_ready_to_archive.png)

The archive can be viewed by clicking the `User Archive` button, located on the top-right, above the users table's components.

![component-users_archive.png](../../screenshots/admin/component-users_archive.png)

To restore an archived user, simply click the `Restore` button for that user.

### Performed Skills

To see a history of a user's performed skill events please visit ``Project -> Users -> Select a User -> Performed Skills``.

![page-user-performed-skills.png](../../screenshots/admin/page-user-performed-skills.png)

Project administrators have the ability to remove individual, selected or all skill events.

* *To delete a single skill event:* click the delete button on the specific skill event row
* <em>To delete **ALL** skill events</em>: click the `Delete All` button on the top right of the table.
* To delete multiple skill events, select them and click the `Delete Selected` button

::: tip
After **Delete All**, a learner can still appear in the project's **Users** table if SkillTree has recorded their participation, such as a visit to the project's Skills Display. SkillTree can restore eligible [Skills Catalog credit](./skills-catalog.md#how-learners-earn-credit) from the original project. To clear their participation and remove them from the table, see [Remove a user from a project](#remove-a-user-from-a-project).
:::

### Individual User Skills Display

You can see what the skills profile and progress display would look like for a particular user by navigating to a specific user page in the dashboard - ``Project -> Users -> Select a User -> User's Display``.
The preview shows the project from the learner's point of view, including their current progress. Opening an admin preview does not record learner participation.

::: tip
We suggest visiting the [Skills Display](/skills-client/#skills-display-integration) view often while building a skill profile to better understand how your users will view the gamification profile and their progress.
Optionally you can also [Add Events Manually](/dashboard/user-guide/skills.html#manually-report-skills) to better understand the client display.
:::

If your gamification profile is utilizing [Skills Versioning](/dashboard/user-guide/skills.html#skills-versioning) then you can view
what the [Skills Display](/skills-client/#skills-display-integration) would look like for a specific version by selecting a different version in the drop-down located on the top-right of the page.

::: tip
Project administrators can now easily export transcripts for users who have made progress in the project, providing a convenient way to manage training records. To download a user's transcript, follow these steps:

- Navigate to Project > Users
- Select the desired user (User's Display page)
- Click the `Download Transcript` button at the bottom of the page

This feature offers greater flexibility and convenience for managing training records, making it easier for project
administrators to track user progress and stay organized.
:::

### Remove a user from a project

Project administrators can remove a learner from the project's **Users** list and reset their progress.

1. Go to **Project → Users**, select the learner, and open **User's Display**.
2. Select **Remove User**.
3. Review the effects in the confirmation dialog and confirm the removal.

SkillTree permanently deletes the learner's existing project progress, including points and achievements, and records the removal under **Project → Admin Activity**. The learner keeps their SkillTree account, roles, and existing project access, so they can return and start again. If the project imports skills from the Skills Catalog, SkillTree can automatically restore eligible credit from the original project when the learner [participates again](./skills-catalog.md#how-learners-earn-credit).

::: warning Effects on other projects
- SkillTree deletes the learner's passed attempts and submissions awaiting grading for quizzes linked to the project. This can affect the learner's progress in other projects that share those quizzes.
- If the project exports skills through the [Skills Catalog](./skills-catalog.md), the learner may lose points and achievements in projects that import those skills.
:::

## Overall Progress

The Overall Progress page provides a comprehensive overview of user performance across all projects, quizzes, and surveys that you administer.

To access the Overall Progress page, navigate to ``Projects -> Users``.

At the top of the page, you will find metrics about the Projects, Quizzes, Surveys, and Badges that you are currently an administrator for.

This is followed by a table of users and their overall progress. Each row in the table represents a user and their overall progress across all projects, quizzes, and surveys.

The table can be sorted by all columns. Each row can be expanded to view the details about that user's progress. The expanded row will show each project that the user made progress in, followed by all of the user's quiz and survey runs.

![page-users-overall-progress.png](../../screenshots/admin/page-users-overall-progress.png)

::: tip
You can also export raw table data to an Excel file by clicking the `Export` button at the top of the table.
:::

### Configuring Included Projects and Quizzes

There are times where you may have a number of projects, quizzes, and surveys that you do not want to include in the overall
progress page, metrics, and quizzes pages.

There is a very easy way to include or exclude projects and quizzes from your view. Please note the configuration
buttons within the projects and assessment information cards at the top of the page.

Clicking on the settings button will open a modal where you can select the projects and quizzes that you want to include
in the overall progress page, metrics, and quizzes pages.

For example, for quizzes and surveys:

![component-configure-quiz-metrics-inclusions.png](../../screenshots/admin/component-configure-quiz-metrics-inclusions.png)

Select one or more items to exclude or include, then use the controls in the middle to move the items between inclusion and exclusion lists.

::: tip Tips
- Please note that these inclusion/exclusion settings are user-specific and will only apply to you.
- Please note that these settings apply to multiple pages, including the Global Metrics, Overall Users Progress and Global Quiz and Survey Runs.
:::

## User Roles

### Default User

All SkillTree Dashboard users are assigned a default user role, which provides the following permissions:

- Take self-paced training hosted in the SkillTree Dashboard
- Access [Progress & Ranking](/dashboard/user-guide/progress-and-ranking.html) pages, Project Catalog, and personal Preferences pages
- Create new [Projects](/dashboard/user-guide/projects.html) (training profiles)

Furthermore, when a user creates a new project, they are automatically granted the [Project Admin](/dashboard/user-guide/users.html#project-admin) role for that project. This role
allows them to manage project access via the [Access page](/dashboard/user-guide/projects.html#access), providing control over who can view and interact with the
project.

### Project Admin
Project Administrator's can modify all
aspects of a Project, up to and including deleting a Project. The initial creator of a Project will automatically be assigned
as the Project Administrator, however, any number of Project Administrators may be assigned. A Project Administrator role is necessary to approve
self-reported Skill requests. Depending on the installation mode, a user may need to have a dashboard account before
being added as a Project Administrator.

Please visit [Project's Access Page](/dashboard/user-guide/projects.html#access) in order to learn how to add/remove project's roles.

### Project Approver

Project Approvers are assigned to a particular project.
The Project Approver role is allowed to approve and deny [Self Reporting](/dashboard/user-guide/self-reporting.html#approval-queue) approval requests while only getting a read-only view of the project. For example users with an Approval Role can only view but not edit subjects, skills and badges.

Please visit [Project's Access Page](/dashboard/user-guide/projects.html#access) in order to learn how to add/remove project's roles.

<conditional visibilityFlag="showDocsForRootRole">

### Root

The Root role is meant for administering the dashboard itself and not any specific project. Users with the Root role can view the Inception project.
Users with the Root role can also assign Root roles to other dashboard users.

Please visit the [Security Settings Section](/dashboard/user-guide/settings.html#security-settings) to learn how to assign this role.

</conditional>



