# Skills Catalog

The Skills Catalog lets project administrators reuse a skill across projects. The project that owns the original skill (the **source project**) exports it to the catalog. Other projects can then import and finalize a linked copy.

Changes to the original skill, such as its description or the number of times learners must perform it, sync to its copies. Each receiving project can set its own **Point Increment**, the number of points awarded each time the skill is performed.

![User Skills Catalog Example](./diagrams/skills-catalog.jpg)

In this example, Projects A and B each export two skills. Three other projects import skills from the catalog. Each receiving project awards credit for its finalized copies when the learner [participates in that project](#how-learners-earn-credit).

## Exporting Skills
Open the subject in your project and select the skills you want to share. Above the skills table, choose **Action → Export To Catalog** and confirm the export.

![Export skills to Catalog](../../screenshots/admin/page-export-to-catalog.png)

Exported skills have an **Exported** tag. Open **Project → Skills Catalog** to review and manage your exports.

![Skills exported to Catalog](../../screenshots/admin/page-skills-exported-to-catalog.png)

::: tip
- Skill names and IDs must be unique in the Skills Catalog.
- To export skills from a group, expand the group, select the skills, and use **Action → Export To Catalog** within the group.
:::

### Exports from invite-only projects

If you export a skill from a [Private Invite Only project](/dashboard/user-guide/projects.html#setting-project-discoverability), other projects can import it through the Skills Catalog. The export shares only that skill. Your project and its other content stay private.

Learners who can access the importing project can self-report the skill there without an invitation to the source project. The importing project must [finalize the skill](#finalization), and the skill must have self-reporting enabled.

What happens next depends on the skill's self-reporting type:

- **Honor System:** SkillTree awards credit on the original skill as soon as the learner submits a qualifying report.
- **Approval Queue:** The request goes to the source project's approval queue. The learner earns credit only after the request is approved.

Earned credit [syncs to the imported copy in the background](#how-learners-earn-credit), so it may take a moment to appear.

Learners can also self-report when the importing project's **Skills Display** is embedded in another web app.

## Importing Skills

1. **Import skills.** Open the subject where you want to add the skills and click **Import**. Find and select one or more skills in the dialog.

   ![Import skills from catalog](../../screenshots/admin/modal-import_catalog_skills.png)

   Imported skills stay disabled until you finalize them. While disabled, they are hidden from learners, do not count toward project or subject point totals, and cannot receive credit, accept self-reports, or be added to badges.

   ![Skills table with disabled imports](../../screenshots/admin/component-table_with_disabled_skills.png)

   To import skills into a [skill group](/dashboard/user-guide/skills-groups.html), expand the group and click its **Import** button.

2. **Adjust the Point Increment (optional).** Click **Edit Skill** next to an imported skill to set a point value that fits your project. For example, if most of your skills award 10 points at a time and the original awards 100, you can set the copy to 10. The number of times learners must perform the skill is set in the source project.

   ![Edit Imported Skill](../../screenshots/admin/modal-edit_imported_skill.png)

3. **Finalize the imports.** Once you've imported the skills you plan to add, click **Finalize** in the dashboard alert. Review the **Finalize Imported Skills** dialog, then click **Let's Finalize!** The process may take several minutes.

   ![Dashboard alert with the Finalize button](../../screenshots/admin/component-catalog_finalize_alert.png)

## Finalization
Finalization enables the imported skills, makes them visible to learners, and adds their available points to the project and subject totals. SkillTree applies eligible progress from the original skills for learners who already participate in the receiving project, including partial progress, and recalculates their project and subject levels. Learners who participate later automatically receive eligible credit they already earned. In both cases, the receiving project's **Point Increment** determines how many points that progress is worth.

::: tip
Import the skills you want to add before finalizing them together. By default, levels are based on a percentage of available points. Finalizing in smaller batches can award levels before all the intended points are available.
:::

## How learners earn credit

A learner qualifies for credit in a receiving project when they do either of the following:

- Open that project's **Progress and Rankings** page in the dashboard or its embedded [Skills Display](/skills-client/#skills-display-integration).
- Earn points from a local skill in that project.

SkillTree checks participation separately for each receiving project. Earning credit in the source project alone does not qualify a learner in any receiving project. Once a learner qualifies, SkillTree applies eligible progress they already earned and automatically syncs new credit from the original skill to the finalized copy. Syncing runs in the background, so points may take a moment to appear.

Suppose **Original** exports a skill that learners must perform three times. Two projects import and finalize it: **Importer A** awards 10 points each time the skill is performed, and **Importer B** awards 15.

1. **Original:** Jordan performs the skill twice. That progress counts only in Original so far.
2. **Importer A:** Jordan opens this project's Skills Display. The progress from Original carries over, giving Jordan **20 points** (2 × 10) in Importer A. Importer B still hasn't awarded any credit for the skill.
3. **Importer B:** Jordan earns points from a local skill in this project. The same progress from Original now counts for **30 points** (2 × 15) in Importer B, in addition to the points from the local skill.

When Jordan performs the skill a third time in Original, SkillTree adds 10 points in Importer A and 15 in Importer B. Jordan doesn't have to repeat the skill in either importing project.

## Managing imported skills

### Modify skill in the original project

Edit a shared skill in its source project. SkillTree syncs those changes to all imported copies in the background. The **Point Increment** is copied when you import the skill and is then managed by each receiving project.

### Self Reporting and Imported Skills

Report skill events to the original skill. Learners can also self-report through a finalized copy in **Progress and Rankings** or the embedded **Skills Display**. SkillTree sends the self-report to the original skill and applies its usual rules. When the learner earns credit there, that credit syncs in the background to finalized copies in projects where the learner [qualifies for credit](#how-learners-earn-credit).

The Skills Catalog supports all [self-reporting options](/dashboard/user-guide/self-reporting.html): **Honor System**, **Approval Queue**, **Quiz**, and **Survey**.

### Catalog and Skills Prerequisites

Only skills without prerequisites can be exported to the Skills Catalog. A receiving project can use an imported skill as a prerequisite for one of its local skills.

### Imported skills and badges

You can add an imported skill to a project badge after finalizing the skill.

### Deleting exported skills

Deleting the original skill also removes its imported copies. SkillTree warns you when other projects have imported the skill.
