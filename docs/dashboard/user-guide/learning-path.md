# Learning Path

The Learning Path feature adds another facet to the overall gamification profile, which forces users to complete skills in a specified order.
Project administrators can configure a learning path using the project's [Badges](/dashboard/user-guide/badges.html) or [Skills](/dashboard/user-guide/skills.html). For example, 
if you set up a simple Learning Path of ``Skill A -> Skill B`` then ``Skill A`` will serve as a prerequisite to ``Skill B`` and no points will be awarded toward ``Skill B`` until ``Skill A`` is fully accomplished.   

![Project Learning Path](../../screenshots/admin/page-project-learning-path.png)

::: tip
Please note that setting up a Learning Path is an optional feature, so don't feel pressured to configure it right away or at all.
You can always add it at a later time. 
::: 

To add a dependency, navigate to ``Project -> Learning Path`` then use the `Add a new item to the learning path` component 
to start adding skills and badges. 

![Add Learning Path Route](../../screenshots/admin/component-manage-learning-path.png)

Both `From` and `To` Input fields support [Badges](/dashboard/user-guide/badges.html) and [Skills](/dashboard/user-guide/skills.html). 
The skill/badge specified in the `From` field will serve as a prerequisite to the skill/badge specified in the `To` field. 
The great news is that you can build an extensive learning path for your students by mixing skills and badges.  

::: tip Good To Know
SkillTree will discover circular learning paths at the time of from and to selection and prevent administrators from adding an 
erroneous learning path route. 
::: 

## Learning Path Progress Page

Trainees can view the project's learning path and their progress from the training overview page by clicking **View** in the **Learning Path** card. The card appears when the project has a learning path and summarizes achieved items and completion percentage.

The learner-facing page includes an interactive prerequisite diagram, a progress summary, and a **Learning Path Routes** table with achievement statuses and links to skills and badges. This helps trainees identify remaining prerequisites and decide what to complete next.

For instructions on using this page, visit the [Learning Path Page in the Training Participation Guide](/training-participation/take-training.html#learning-path-page).

## Orientation
The Learning Path feature supports both vertical and horizontal orientations. The orientation can be toggled by clicking on
the button at the top right of the Learning Path page.

![Learning Path Orientation](../../screenshots/admin/page-project-learning-path-orientation.png)

## Fullscreen Mode
The Learning Path page supports fullscreen mode, which can be enabled by clicking on the fullscreen button at the top
right of the Learning Path page.

![Learning Path Fullscreen](../../screenshots/admin/page-project-learning-path-fullscreen.png)

You can continue to make modifications to the Learning Path while in fullscreen mode. The management functions will be
at the top of the Learning Path view.

## Additional Settings
By clicking the settings button on the top right, an additional menu will allow for further customization of the Learning Path.

![Learning Path Fullscreen](../../screenshots/admin/page-project-learning-path-settings.png)

- Focus On Select - When enabled, clicking on an item in the learning path will cause the learning path to pan and focus on that item. 
- Smooth Focus - When enabled, along with Focus On Select, the learning path will animate the pan and focus transition.
- Dynamic Height - When enabled, the height of the learning path will adjust dynamically based on the dimensions of the path. Dynamic Height is not available in fullscreen mode.

::: tip Settings and Orientation Are Saved
Changes made to the settings and orientation will be saved to the browser's local storage and will persist between sessions.
:::

## Best practices
- Do not create very complex learning paths - a simple, direct and shallow prerequisite chain/tree is the best approach. 
- Instead of adding a large amount of prerequisite skills consider adding all of those skills to a badge and then using that badge in the Learning Path instead 
- Use prerequisites sparingly as they complicate the training profile


## Cross-Project Prerequisites

Cross-Project Prerequisites facilitate cross-application training and enable users to become domain experts across several applications. 
These dependencies are critical when actions are required to be performed in more than one tool in order to complete a task.                                        

### Share a skill

1. In the project that owns the skill, open **Learning Path** and scroll to **Share skills from this project with other projects**.
2. Select the skill to share, then choose a receiving project or check **Share With All Projects**.
3. Click **Share**.

You can share a skill with several individual projects or with **All Projects**. SkillTree blocks duplicate shares and prevents you from combining the two sharing modes for the same skill, even when the conflicting share is on another page of the table.

To switch sharing modes, first remove the existing shares for that skill. **Removing a share also removes the Learning Path routes that use it.**

### Add a shared skill as a prerequisite

1. In the receiving project, open **Learning Path**. You can confirm the share under **Available skills from other projects for use as prerequisites**.
2. Under **Add a new item to the learning path**, check **Include skills shared from other projects**. Shared skills are hidden in **From** by default.
3. In **From**, choose the prerequisite from **Shared Skills**. The picker groups local suggestions under **This Project**. Type part of the shared skill’s name or ID to find it, even if it isn’t in the initial list.
4. In **To**, select the local skill or badge that requires the prerequisite, then click **Add**.

![Learning Path route form with shared skills enabled and From results grouped under This Project and Shared Skills](../../screenshots/admin/component-shared-learning-path-prerequisite.png)

### Browse shared skills

The outgoing table under **Share skills from this project with other projects** and the incoming table under **Available skills from other projects for use as prerequisites** both show **Total Rows**. Use the pagination controls to browse shares or change the page size, and select **Shared Skill** or **Project** to sort. Each table remembers its sort and page size independently.
