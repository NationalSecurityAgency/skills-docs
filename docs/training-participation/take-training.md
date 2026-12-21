# Take a Training

A single training is also known as a SkillTree Project.

![Project progress page in Expanded view](../screenshots/progress-and-ranking/client-display-proj.png)

In **Expanded** view, the training entry page provides an overview of your progress and includes the following key items:

- **Overall Points**: Displays your total points and progress across all skills
- **Overall Level**: Shows your current level and progress toward the next level
- **Level Progress**: Visual indicator showing your progress toward the next level
- **Achieved Skills**: Progress bar showing completed skills versus total available
- **Point History**: Time chart with historical depiction of your point progress
- **Overall Rank**: Your current standing among all users
- **My Badges**: Number of earned and available badges (only displayed if badges are configured for this training)
- **Subjects**: Displays your progress for each subject, including achieved levels and point progress

From here users can proceed to:
- [My Rank Page](/training-participation/take-training.html#my-rank-page): View your rank on the training leaderboard
- [My Badges Page](/training-participation/take-training.html#my-badges-page): View your earned and available badges
- [Learning Path Page](/training-participation/take-training.html#learning-path-page): View prerequisites and track your progress along the training's learning path
- [Subject Page](/training-participation/take-training.html#subject-page): View progress in a specific subject and all of its available skills
- **Search and Jump to Skill**: Quickly find any skill by name across all subjects and navigate directly to it

At the bottom of the page, you'll find a **Download Transcript** button that allows you to save a detailed record of your training progress. For more information about the transcript and its contents, check out the [Transcript](/training-participation/take-training.html#transcript) section.

::: tip Good To Know
If this training uses skills from the Skills Catalog, eligible progress you've already earned on those skills can count here too. While SkillTree syncs that credit, the progress home page may show **Loading your latest progress**. You can keep browsing. The home page refreshes automatically when the sync finishes.
:::

::: tip
If the project has not been added to your homepage, you will see a `My Projects +` button shortcut at the top of the page to seamlessly add this project to your training portfolio.
To learn more about managing your training portfolio on the homepage, please visit the [Home Page](/training-participation/training-portfolio.html#home-page) section.
:::

## Compact Progress View

Use **Compact** view when you want to check your progress at a glance and get back to learning. The smaller overview leaves more room for the subjects or skills you came to work on. Switch to **Expanded** view when you want to take a closer look at your progress.

On a project or subject progress page, the toggle is in the top-right corner of the progress overview card. Select **Collapse progress view** to switch to **Compact** view, or select **Expand progress view** in the same spot to return to **Expanded** view.

![Movies project in Compact view, with the expand button at the top right of the progress overview and six subject cards below](../screenshots/progress-and-ranking/client-display-proj-compact.png)

In the SkillTree dashboard, the toggle changes the view only for the current page. If you navigate away or reload the page, SkillTree returns to your saved preference or the project's default.

To set the starting view across projects, go to [User Preferences](/training-participation/training-portfolio.html#preferences) and choose **Default Progress View**. Select **Compact** or **Expanded** to override the project default, or select **Use project default** to follow each project's setting.

::: tip Good To Know
If you're viewing SkillTree training inside another web application, SkillTree saves your view choice in the browser you're using instead of in **User Preferences**.
:::

## My Rank Page

To open the My Rank page, select **View** in the **My Rank** card in **Expanded** view, or select **Rank details** in **Compact** view when the link is available.

The My Rank page shows:
- **Your Rank**: Your current position among all participants
- **Current Level**: Your current skill level
- **Total Points**: Your cumulative points across all skills
- **Total Participants**: Number of users participating in the training
- **Level Distribution Chart**: Visual breakdown of users across different levels
- **Encouragements**: System notifications that celebrate your progress and encourage you to maintain your lead in the learning journey
- **Leaderboard**: List of users ranked by points

![page-progress-and-rankings-my-rank.png](../screenshots/progress-and-ranking/page-progress-and-rankings-my-rank.png)

::: tip
Use the **10 Around Me** button to see your position relative to other participants on the leaderboard
:::

## My Badges Page

To open the My Badges page, select **View** in the **My Badges** card in **Expanded** view, or select **View badges** in **Compact** view when the link is available.

The My Badges page shows:

- **My Earned Badges**: A list of badges you've earned
- **Available Badges**: A list of badges you can still earn

![page-progress-and-rankings-my-badges.png](../screenshots/progress-and-ranking/page-progress-and-rankings-my-badges.png)

Available badges show your current progress for each badge. You can drill down into [a badge](/training-participation/take-training.html#badge-page) to see your comprehensive progress and the remaining skills and points needed to earn it.

::: tip
- Use the badge filter to show only project badges, gems, or global badges
- Use the badge name search to find a specific badge
:::

You can also drill down into any earned [badge](/training-participation/take-training.html#badge-page) to see the skills and points that contributed to earning it.

## Learning Path Page

When a training has a learning path, the project overview links to it. In **Expanded** view, the **Learning Path** card shows the number of items you have achieved and your completion percentage. Click **View** in this card to open the Learning Path page.

A learning path connects skills and badges in the order required by the training creator. For example, in `Skill A -> Skill B`, you must fully achieve **Skill A** before you can earn points toward **Skill B**. If an item has multiple prerequisites, you must complete all of them before proceeding.

### Track Your Progress

The page displays an interactive diagram of the training's learning path:

- **Progress Summary**: Shows the number of achieved items out of the total items in the path, along with a completion percentage and progress bar. This tracks learning path items rather than overall training points.
- **Skills and Badges**: Different icons identify skills and badges; achieved items display a check mark.
- **Connections**: Show which items are prerequisites for later items in the path.

Use the diagram to identify prerequisites you still need to complete, then open a skill or badge to review its requirements and continue training.

![Learning Path Page](../screenshots/progress-and-ranking/client-display-learning-path.png)

### Learning Path Routes

Below the diagram, the **Learning Path Routes** table lists each prerequisite relationship:

| Column | Explanation |
| --- | --- |
| From | The prerequisite skill or badge |
| From Status | Whether you have achieved the prerequisite: `Achieved` or `Not achieved` |
| To | The skill or badge that requires the prerequisite |
| To Status | Whether you have achieved the dependent item: `Achieved` or `Not achieved` |

Click a skill or badge name in the table to open its details. You can sort the columns and use the pagination controls to browse longer paths. Prerequisites shared from another project include the source project's name.

### Continue with Up Next

After you complete a skill or earn a project badge in a learning path, look for **Up Next** near the achievement date on its details page. Click the linked skill or badge name to continue. **Up Next** suggests one step at a time and skips items you've already completed. If there’s no remaining step to suggest, the link doesn't appear.

![Completed skill showing the Up Next link beside the achievement date](../screenshots/progress-and-ranking/client-display-learning-path-up-next.png)

If the next item is locked, **Up Next** can take you to an unfinished prerequisite you can work on now. For example, if **Skill C** requires both **Skill A** and **Skill B**, completing **Skill A** can send you to **Skill B** first. Once both are complete, you can continue to **Skill C**.

### Customize the Diagram

Use the controls above the diagram to switch between vertical and horizontal orientations or open the diagram in fullscreen mode. Your orientation preference is saved in your browser between sessions.

::: tip
Learning paths are optional and are configured by the training creator. To learn about configuring prerequisites, visit the [Learning Path administrative guide](/dashboard/user-guide/learning-path.html).
:::

## Subject Page

To open a subject page, click **View** on its **Subject** card. The subject progress overview supports both [Compact and Expanded views](#compact-progress-view). In **Expanded** view, the overview includes:
- **Subject Points**: Overall subject points progress
- **Subject Level**: Shows your current level and progress toward the next level for this specific subject (which may differ from the overall training or other subjects)
- **Subject Rank**: Your standing among all users in this subject (which differs from the overall training or other subjects)
- **Point History**: Tracks your progress over time using a chart of your point progress in this subject

Following the overall subject progression displays, you'll find a list of all skills and their progress in the current subject.

![Subject progress page in Expanded view](../screenshots/progress-and-ranking/client-display-subject-comedy.png)

Each skill displays points and a progress bar showing completed points versus total available. Click on a skill name or progress bar to view its [Skill Page](/training-participation/take-training.html#skill-page).

Several optional items may appear based on the skill type and training configuration:
- **Badges**: Badges that this skill contributes to, with badge names linking to their respective pages
- **Self-Reporting Tag**: A tag indicating how this skill can be self-reported and consecutively achieved. For more details, see [Self Reporting](/training-participation/take-training.html#self-reporting)
- **Skill Tags**: Tags assigned to this skill by the training creator. If skills have tags, a tag filter appears above the skill list
- **Skill Groups**: Training creators can organize skills into groups. For more information, see [Skill Groups](/training-participation/take-training.html#skill-groups)

You can learn more about a skill in two ways:
- Click on skill name or progress bar to visit the [Skill Page](/training-participation/take-training.html#skill-page)
- Enable the `Skill Details` switch in the top-right corner of the skills list. When enabled, additional skill details will appear under each skill, similar to the information on a [single skill](/training-participation/take-training.html#skill-page) page.

::: tip
- Use the skill name search above the skill list to find specific skills
- Use the skill type filter to the right of the search box to filter by specific skill attributes or types. The available filters are:
  - Progress Filter: Filter skills by progress or completion status
  - Attribute Filter: Filter skills by tags, pending approval, or badge membership
  - Self-Reporting Filter: filter by one of the [self-reporting](/training-participation/take-training.html#self-reporting) types
:::

### Skill Groups

Training creators can optionally organize some or all of the subject's skills into groups. When skills are grouped, they
will be organized under a Skill Group that includes a title, progress tracking, and collapse controls.

![client-display-single-skill-group.png](../screenshots/progress-and-ranking/client-display-single-skill-group.png)

The expand/collapse controls appear next to each group's title. The expansion state is saved in your browser's local
storage, so your preferences are maintained between sessions.

::: tip
Use the expand/collapse all groups controls at the top of the skill list to manage multiple groups at once.
:::

::: note
You can click on any Skill Group title to navigate to its dedicated page and view its details and skills.
:::

## Skill Tags

Training creators may assign Skill Tags to skills to organize related training across subjects. Tags can represent topics, learning tracks, collections, technologies, competencies, or any other grouping that helps describe how skills are related.

When Skill Tags are configured for a training, they may appear in several trainee-facing views:

- **Training overview page**: Displays tags available across the entire training
- **Subject overview pages**: Displays tags associated with skills in that subject
- **Skill lists**: Displays tags on individual skills and enables filtering by tag
- **Skill page**: Displays tags assigned to the selected skill
- **Training-wide search**: Allows you to search for and navigate directly to tag progress pages

![Skill Tags List](../screenshots/progress-and-ranking/skill-tags-list.png)

Skill Tags provide another way to explore training content beyond subjects, badges, and skill groups. For example, a single tag can bring together related skills from multiple subjects.

### All Skill Tags Progress Page

When a training includes Skill Tags, you can view progress across all tags in the project. This page provides a tag-focused summary of your progress and helps you quickly identify areas where related skills are grouped together.

Use the All Skill Tags progress page to:

- View all tags available in the training
- See your progress for each tag
- Identify tagged collections of skills that still need work
- Navigate to a specific tag for more details

![Skill Tags Page](../screenshots/progress-and-ranking/page-skill-tags.png)

### Single Skill Tag Progress Page

Clicking a tag opens a dedicated progress page for that specific tag. The Single Skill Tag progress page tracks your progress through all skills associated with that tag.

From a tag progress page, you can:

- View all skills associated with the tag
- Track earned points and overall completion for that tag
- Open individual skills to continue training
- Understand how tagged skills relate across the training

This is useful when you want to focus on a particular topic or training collection without needing to browse each subject individually.

![Skill Tag Page](../screenshots/progress-and-ranking/page-skill-tag.png)

::: tip
You can also use [Training Wide Search](/training-participation/take-training.html#training-wide-search) to quickly find a tag by name and jump directly to its progress page.
:::

## Badge Page

To access a Badge page, click the **View** button inside the **My Badges** card and then click on the **View** button for a specific badge.

The badge page shows badge's name, description, and overall badge progress followed by a list of skills and points that contribute to earning the badge.
Earn all the skills and you will get the badge! 

When you earn a project badge in a learning path, look for [**Up Next**](#continue-with-up-next) near the achievement date to continue along the path.

![client-display-badge-page.png](../screenshots/progress-and-ranking/client-display-badge-page.png)

Each skill displays points and a progress bar showing completed points versus total available. Click on a skill name or progress bar to view its [Skill Page](/training-participation/take-training.html#skill-page).

Several optional items may appear based on the skill type and training configuration:
- **Self-Reporting Tag**: A tag indicating how this skill can be self-reported and consecutively achieved. For more details, see [Self Reporting](/training-participation/take-training.html#self-reporting)
- **Skill Tags**: Tags assigned to this skill by the training creator. If skills have tags, a tag filter appears above the skill list

You can learn more about a skill in two ways:
- Click on the skill name or progress bar to visit the [Skill Page](/training-participation/take-training.html#skill-page)
- Enable the `Skill Details` switch in the top-right corner of the skills list. When enabled, additional skill details will appear under each skill, similar to the information on a [single skill](/training-participation/take-training.html#skill-page) page.

::: tip
- Use the skill name search above the skill list to find specific skills
- Use the skill type filter to the right of the search box to filter by specific skill attributes or types. The available filters are:
  - Progress Filter: Filter skills by progress or completion status
  - Attribute Filter: Filter skills by tags, pending approval, or badge membership
  - Self-Reporting Filter: filter by one of the [self-reporting](/training-participation/take-training.html#self-reporting) types
:::

### Gems

Training creators may sometimes offer exclusive "Gem" badges, rare opportunities available only within a specific time
window. To claim this coveted badge, you must complete all its required skills before the deadline. The expiration date
is prominently displayed on the badge card across all badge
views: [My Badges](/training-participation/take-training.html#my-badges-page), and the Badge details
page. 

### Bonus Award

Certain badges feature a Bonus Award, adding an exciting competitive element by granting a special badge token when
completed by the deadline.

You'll find a clear deadline message for the Bonus Award displayed below the badge's name. If earned, the additional
award icon will appear in the badge card across all views: on
your [My Badges](/training-participation/take-training.html#my-badges-page) page and the Badge
details page.

## Skill Page

To access a Skill page, simply click on the skill's name or progress bar from the Subject Page.
A Skill represents a single, focused step in your learning journey. The skill description will guide you on how to master it.

The Skill Overview page provides a comprehensive view of your progress, including:
- Skill name and description
- Total available and earned points
- Points earned today

Repetition is often essential for effective learning, so some skills may require multiple successful completions. The
training configuration determines whether you can earn multiple completions immediately or if there's a time window
requiring a minimum number of hours between completions. The Skill Overview's progress and information cards clearly
show how many occurrences/points are available and how many have been completed.

![client-display-skill-page-avatar.png](../screenshots/progress-and-ranking/client-display-skill-page-avatar.png)

Additional optional elements may appear in the skill details, depending on the skill type and configuration:
- **Badges**: Links to badges earned by completing this skill
- **Self-Reporting**: Instructions for self-reporting progress and achieving consecutive completions (see [Self Reporting](/training-participation/take-training.html#self-reporting) for more details)
- **Skill Tags**: Categories assigned by the training creator
- **Prerequisites**: A list of required skills and a visual diagram of their relationships
- **Slides**: Optional presentations to further enhance training materials
- **Enhanced Media**: Optional video or audio content to enrich the learning experience
- **Expiration**: A clear deadline indicating when the skill will expire (if applicable)

Use the **Next** and **Previous** buttons at the top and bottom of the skill page to browse skills in list order. After you complete a skill in a learning path, use [**Up Next**](#continue-with-up-next) near the achievement date to follow the learning path.

::: tip Keyboard Shortcuts
Navigate between skills using these keyboard shortcuts:
- Previous Skill: `Ctrl + Alt + p` (p for previous)
- Next Skill: `Ctrl + Alt + n` (n for next)

You can customize these shortcuts on your [Preferences](/training-participation/training-portfolio.html#preferences) page.
:::

### Self Reporting

Skills with a self-report tag can be marked as completed directly by the learner. For example, the skill below has an Honor tag and can be earned immediately.

![client-display-self-report-honor-tag.png](../screenshots/progress-and-ranking/client-display-self-report-honor-tag.png)

Here multiple self-reporting types that skills can be created with:
- **Honor System**: Points are awarded immediately upon self-reporting completion
- **Approval Queue**: Your request enters an approval queue for review by training administrators
- **Quiz**: Pass a knowledge check with multiple questions
- **Survey**: Complete a feedback survey to earn credit
- **Audio/Video**: Watch or listen to multimedia content to earn credit

#### Honor

After completing the tasks and actions outlined in the skill's description, click the **Claim Points** button to earn points.

#### Approval

After completing the required tasks and actions, click the **Begin Request** button to submit your request for approval.
You'll see a justification input field, which may be optional or required. The skill's description may specify what
information should be included in your justification.

Once you've entered your justification, click the **Submit** button to send your request for approval. If approved,
you'll receive points; if denied, no points will be awarded. However, both your request and the response will remain
visible in the history below the description.

The justification field uses the SkillTree Rich Text Editor, allowing for a wide range of information to be included in
your justification.
<Content path="/dashboard/user-guide/common/rte.md"/>

#### Quiz 

To earn points for this quiz-based skill, you'll need to complete a quiz by answering all questions correctly.
Click the **Take Quiz** button to get started. Be sure to review the skill's description for any important details before you begin.

Please visit [Quizzes and Surveys](#quizzes-and-surveys) section for further details on how to take a quiz.

#### Survey

To earn points for this survey-based skill, you'll need to complete a survey by answering all the questions.
Click the **Complete Survey** button to get started. Be sure to review the skill's description for any important details before you begin.

Please visit [Quizzes and Surveys](#quizzes-and-surveys) section for further details on how to take a survey.

### Slides

Some skills may include additional presentation materials in the form of slides, which appear above the skill's description.

The built-in slide viewer offers:
- **Intuitive navigation between slides** - Use the previous and next buttons at the bottom of the slide viewer
- **PDF download capability** - Access the download button at the bottom right of the slide viewer
- **Full-screen presentation mode** - Click the full-screen button at the top right of the slide viewer
- **Slide resizing** - Drag the bottom-right corner handle that appears on hover

::: tip
Resize the slides by dragging the bottom-right corner. Your preferred size will be saved in your browser's local storage.
:::

In **full-screen mode**:
- Navigate using `left`/`right` arrow keys
- Access navigation controls by hovering near the bottom
- Exit using the `Escape` key or the exit button in the navigation controls

### Audio/Video

To earn points for this audio/video-based skill, you must watch or listen to the entire clip. The video/audio player is located above the skill's description.

::: tip
Resize the video by dragging the bottom right corner. Your preferred size will be saved in your browser's local storage.
:::

#### Video and Audio Downloads

When the training creator enables downloads, a download button appears in the video or audio player's control bar. Click it to download the media file for later reference. This is also available for media in quiz and survey questions when downloads are enabled for that item.

Downloading or playing a file outside SkillTree does not record playback progress or earn points. To earn an audio/video-based skill through playback, watch or listen to the clip in the SkillTree player.

### Prerequisites

Skills with prerequisites will display a locked icon on their progress bar.
All the prerequisites must be completed before the skill can be unlocked. Below the skill description, you'll find a
diagram showing all required skills and their progress.

::: tip
You can navigate to prerequisite skills by clicking directly on a node in the graph or by selecting a skill name from
the prerequisites table below.
:::

### Expiration

Training creators can configure skill achievements to expire after a set period, allowing users to re-earn them later.
There are two types of expiration:

#### Date-Based Expiration

Skill achievements expire on a specific date and can be re-earned afterward. The expiration date is displayed above the
progress bar, right below the earned points.

#### Time-Based Expiration

Skill achievements expire after a set number of days but can be re-earned at any time. Each time the skill is completed,
the timer resets and the expiration is extended by the configured number of days. The expiration deadline and an option
to re-perform the skill are displayed above the progress bar, right below the earned points.

## Quizzes and Surveys

### Take a Quiz

Before taking a quiz, you'll see a splash page with important details:
- Number of questions
- Time limit (if applicable)
- Number of attempts (which may be unlimited)
- Quiz description (if provided)

Click the **Start** button to begin the quiz.

![Client Display Quiz Run Screenshot](../screenshots/progress-and-ranking/client-display-quiz-run.png)

You may encounter five types of questions:
- **Multiple Choice**: Select one correct answer
- **Multiple Answers**: Select all correct choices to earn credit
- **Input Text**: Free-form text response, graded by quiz administrators
- **Matching**: Match items from one list with their correct matches in another list
- **Fill-in-the-Blank**: Enter the missing word or phrase in each blank within the question

For **Fill-in-the-Blank** questions, fill in every blank before submitting the quiz. Your answers are automatically checked against the accepted answers configured by the quiz administrator. Capitalization and leading or trailing spaces do not affect grading, but the rest of the answer must match an accepted word or phrase. Every blank must be correct to earn credit for the question; there is no partial credit.

To finish the quiz, click the **Complete Quiz** button. The results page will then appear. Multiple Choice, Multiple Answers, Matching, and Fill-in-the-Blank questions are automatically graded by the system.

If your quiz includes Input Text questions, these will be manually graded by quiz administrators. When you complete the quiz, administrators will be notified and the quiz will be marked as "Needs Grading."

::: tip
You can always review your quiz attempts, including those awaiting grading, on the [Quizzes and Surveys History](/training-participation/training-portfolio.html#quizzes-and-surveys-history) page.
:::

If you answer the required number of questions correctly, your quiz will be marked as **Passed** and you'll receive credit. Otherwise, it will be marked as **Failed**. You may be able to retake the quiz if you haven't exceeded the maximum number of attempts (some quizzes offer unlimited attempts).

::: tip Good To Know
Quiz creators have several configuration options:
- Number of correct answers needed to pass
- Time limit for completion
- Maximum number of attempts
- Randomization of questions and answers between attempts
- Option to show correct answers on failed attempts
- Option to retake only incorrect questions
- Option to show quiz description during the quiz
- Ability to add answer hints for each question
:::

### Take a Survey

Before starting a survey, you'll see an overview page with:
- The total number of questions
- A description of the survey (if provided)

Click the **Start** button to begin.

You'll encounter four types of questions:
- **Multiple Choice**: Choose one correct answer
- **Multiple Answers**: Select all correct options to earn credit
- **Input Text**: Provide a free-form text response
- **Rating**: Use a star-based rating system

To complete the survey, click the **Complete Survey** button.

::: tip
You can always review your survey completions on the [Quizzes and Surveys History](/training-participation/training-portfolio.html#quizzes-and-surveys-history) page.
:::

## Training Wide Search

Training-wide search functionality enables users to quickly find and navigate to any skill, group, subject, tag, or badge by name.
This is an effective method to jump directly to any skill, group, subject, tag, or badge from any page of the training.

The search can be activated either through a dedicated search button in the top right corner of the training or by using customizable keyboard shortcuts.
- To initiate the search via the search button, click the **Search** button in the top right corner of the training page.
- To initiate the search via a keyboard shortcut, press **Ctrl + K** to open the search box.

Once the search is initiated, the search modal will appear in the middle of the screen.

![component-training-wide-search.png](../screenshots/progress-and-ranking/component-training-wide-search.png)

To use the search:
- Type the name of the skill, group, subject, tag, or badge you are searching for into the search box.
- Use the up and down arrow keys to navigate through the search results.
- Press **Enter** to select and navigate directly to a skill, group, subject, tag, or badge page.
- Press **Escape** to close the search modal.

::: tip Shortcut Customization
To customize the keyboard shortcuts for training-wide search:
- Click on the User icon in the top right corner of the training page and select **Settings**.
- Navigate to the [**Preferences**](/training-participation/training-portfolio.html#preferences) tab and select **Preferences** tab.
- In the "Keyboard shortcuts when taking a training" section, update the "Search" input and click **Save**.
:::

## Transcript

Download your training transcript using the **Download Transcript** button at the bottom of the training entry page. The
transcript provides:

- A comprehensive overview of your progress, including total points earned, badges, level, and skills
- Detailed pages for each subject, listing all skills and their current completion status

## Contact

Each training is managed by dedicated administrators who have exclusive administrative access and specialized knowledge
of that training. To reach them, click the **Contact Project** button in the top right of the page title.

![contact project form](../screenshots/progress-and-ranking/contact_admins_form.png)  
