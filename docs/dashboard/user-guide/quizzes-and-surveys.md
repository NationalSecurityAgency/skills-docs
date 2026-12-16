# Quizzes and Surveys

Quizzes and Surveys can be created and managed on the administrative side of the SkillTree Dashboard
and seamlessly administered by associating them to [Skills](/dashboard/user-guide/self-reporting.html) or running them independently.

- [Quiz](/dashboard/user-guide/quizzes-and-surveys.html#quiz) - a knowledge check composed of multiple questions with a passing requirement
- [Survey](/dashboard/user-guide/quizzes-and-surveys.html#survey) - data collection technique utilizing one or more questions

A Quiz/Survey association to an existing skill requires successful completion of that Quiz/Survey
in order to earn the skill and its points. In the case of a quiz, then the quiz serves as the skill's knowledge check.
On the other hand associating a survey is method to get feedback about that skill or collect some pieces of important
data related to the skill.

To view existing quizzes or surveys or to create a new Quiz or Survey please navigate to `Quizzes and Surveys` page
featured under the main Navigation on the administrative part of the Dashboard. 

![Quizzes and Surveys Page Screenshot](../../screenshots/admin/page-quizzes.png)

To create a new Quiz or a Survey please click on `Quiz/Survey+` button and the `New Quiz/Survey` form will be displayed. 

![New Quiz Modal Screenshot](../../screenshots/admin/modal-new-quiz.png)

``New Quiz/Survey`` form fields are: 

| Field       | Explanation                                                                                                                                                                                                                              | 
|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------| 
| Name        | The name of the quiz or the survey                                                                                                                                                                                                       |
| Type        | Can either be `Quiz` or `Survey`; the type is *immutable* and can only be changed at the initial creation time.                                                                                                                          |
| Description | A description will be visualized on a splash screen when a user starts a quiz or a survey. You can build a visually pleasing comprehensive description using SkillTree's [Rich Text Editor](/dashboard/user-guide/rich-text-editor.html) |

::: warning Friendly Reminder
The `Type` for a `Quiz` or a `Survey` must be selected at creation time and cannot be modified at a later time.
:::

::: tip
Although the description is optional it is generally recommended to create one.
Using the [Rich Text Editor](/dashboard/user-guide/rich-text-editor.html) we encourage authoring visually pleasing
descriptions.
:::

## Quiz

A quiz is a knowledge check composed of multiple questions with a passing requirement. Quizzes can be associated to a skill 
or can be executed independently. Associating a Quiz to an existing skill will require successful completion of that Quiz
in order to earn the skill and its points. In the case of a quiz, then the quiz serves as the skill's knowledge check.

Quizzes support five types of questions:
- [Multiple Choice](#multiple-choice-questions) - Single correct answer
- [Multiple Answers](#multiple-answers-questions) - Multiple correct choices; all must be selected to earn credit
- [Input Text](#input-text-questions) - Free-form text response, graded manually or with SI when configured
- [Matching](#matching-questions) - Match items from one list with their correct matches in another list
- [Fill-in-the-Blank](#fill-in-the-blank-questions) - Enter missing words or phrases; answers are automatically graded against the accepted answers configured for each blank

To administer a quiz click `Manage` button for that quiz on the `Quizzes and Surveys` page. 

![Quiz Page Screenshot](../../screenshots/admin/page-quiz.png)

::: tip
The answer portion of each question can be collapsed or expanded. Use the **Expand All**/**Collapse All** button (`+`/`-`) at the top of the page to control all questions at once, or click the individual expand/collapse icons (`>`/`⌄`) next to each question text.
:::

To add a new question please click `Question +` button.

![New Questions Modal Screenshot](../../screenshots/admin/modal-new-question.png)

The Question's text supports all the same features that the [Description Editor](/dashboard/user-guide/rich-text-editor.html) currently affords which 
includes a generous feature set including attaching or copy-and-pasting screenshots. 

::: tip
Use the `Preview` button on the top left below the Quiz name in order to see what the quiz will look like to your users.
:::

::: tip
Did you know, you can use **SkillTree's SI Assistant** to generate quiz questions, [Learn more](/dashboard/user-guide/ai-assistant.html#ai-powered-single-quiz-question-generation)
:::

### Multiple Choice Questions

Multiple Choice questions let participants select one answer from a list of options. This question type is available for both quizzes and surveys. Quiz answers are automatically graded; survey responses have no correct or incorrect answer.

To create a Multiple Choice question:

1. Click `Question +`, or edit an existing question.
2. Select `Multiple Choice` from the question type dropdown.
3. Enter the question text and at least two answer options under **Answers**.
4. For a quiz, check exactly one correct answer on the left. For a survey, enter the options without selecting a correct answer.
5. Save the question and use `Preview` to check how it appears to participants.

For example:

```text
Question: Which planet is closest to the Sun?
Options: Mercury, Venus, Earth, Mars
Correct answer: Mercury
```

Participants can select only one option. On a quiz, selecting the configured correct answer earns credit for the question.

### Multiple Answers Questions

Multiple Answers questions let participants select more than one option. This question type is available for both quizzes and surveys. Quiz answers are automatically graded; surveys collect selections without grading them.

To create a Multiple Answers question:

1. Click `Question +`, or edit an existing question.
2. Select `Multiple Answers` from the question type dropdown.
3. Enter the question text and at least two answer options under **Answers**.
4. For a quiz, check two or more correct answers on the left. For a survey, enter the options without selecting correct answers.
5. Save the question and use `Preview` to check how it appears to participants.

For example:

```text
Question: Which of these are primary colors of light? Select all that apply.
Options: Red, Green, Blue, Yellow
Correct answers: Red, Green, Blue
```

On a quiz, participants must select all correct options and no incorrect options to earn credit for the question; partial credit is not awarded. On a survey, participants select one or more options that apply to them.

### Input Text Questions

Input Text questions let participants write a free-form response instead of choosing from predefined options. This question type is available for both quizzes and surveys. Quiz responses require [manual grading](#manual-answer-grading) or [SI grading](#ai-powered-grading) when configured; survey responses are collected without grading.

To create an Input Text question:

1. Click `Question +`, or edit an existing question.
2. Select `Input Text` from the question type dropdown.
3. Enter the question text, including any instructions about what the response should cover.
4. Save the question. You do not need to enter answer options; the disabled text area in the editor represents the participant's response field.
5. Use `Preview` to check how it appears to participants.

For example:

```text
Question: Explain how you would identify and report a phishing email.
```

For manually graded quizzes, administrators mark each response as correct or wrong after submission. If SI grading is enabled for the question, the configured SI grader evaluates the response. Unlike Fill-in-the-Blank questions, Input Text responses are not automatically checked against a list of accepted words or phrases.

### Matching Questions

Matching questions ask participants to match terms with their corresponding values, such as definitions, categories, or related concepts. This question type is available for quizzes, not surveys, and is automatically graded.

To create a Matching question:

1. Click `Question +`, or edit an existing quiz question.
2. Select `Matching` from the question type dropdown.
3. Enter the question text with instructions about what participants should match.
4. Under **Answers**, enter at least two pairs, with a term on the left and its matching value on the right. Use the `+` and `-` buttons to add or remove pairs.
5. Provide text for both parts of every pair. Terms must be unique, and matching values must also be unique.
6. Save the question and use `Preview` to check how it appears to participants.

For example:

```text
Question: Match each country with its capital.
Pairs:
France -> Paris
Japan -> Tokyo
Canada -> Ottawa
```

Each configured pair defines a correct match; you do not need to check correct-answer boxes. Participants must match every pair correctly to earn credit for the question; partial credit is not awarded.

### Fill-in-the-Blank Questions

Fill-in-the-Blank questions let participants complete a statement by entering missing words or phrases directly into the question. This question type is available for quizzes, not surveys, and does not require manual or SI grading.

To create a Fill-in-the-Blank question:

1. Click `Question +`, or edit an existing quiz question.
2. Select `Fill In the Blank` from the question type dropdown.
3. Insert a sequence of two or more underscores, such as `___`, wherever an answer should go in the question text. Each sequence creates one blank.
4. Enter the correct answer for each blank in the corresponding field under **Answers**, in the order the blanks appear in the question.
5. To accept more than one answer for a blank, separate the alternatives with a semicolon (`;`).
6. Save the question and use `Preview` to check how it appears to participants.

For example:

```text
Question: The capital of France is ___, and the capital of the United States is ___.
Answer for blank 1: Paris
Answer for blank 2: Washington, D.C.;Washington DC;Washington
```

A question must contain at least one blank, and every blank must have a configured answer. Participants must fill in every blank before submitting the quiz. Answers are matched against the configured alternatives without regard to capitalization or leading and trailing spaces. All blanks must be answered correctly to earn credit for the question; partial credit is not awarded.

### Answer Hints

When creating a question, quiz administrators can configure helpful answer hints, which are displayed next to the
question during the quiz. To enter a hint, create a new question or edit an existing one and click the
`Enable Answer Hint` switch.

![modal-new-question-hint-component.png](../../screenshots/admin/modal-new-question-hint-component.png)

Additionally, administrators can enable the [Only Show Hints on Retake Attempts](/dashboard/user-guide/quizzes-and-surveys.html#setting-only-show-hints-on-retake-attempts) option, which
will only display answer hints on subsequent quiz retakes after the first attempt was unsuccessful.
To enable or disable this option, navigate to the Quiz's Settings page.


### Slide Deck for Quiz

SkillTree enables seamless integration of PDF-based slide decks directly into quizzes, allowing you to enhance training
materials with professionally designed presentations created in tools like PowerPoint and exported as PDFs.

You have two methods to add slide decks:

- **SkillTree Hosted:** Upload PDF files directly using the file upload form (Browse button) or via drag-and-drop
- **Externally Hosted:** Provide a URL to a PDF hosted on an external web server (e.g., https://example.com/slides.pdf)

To set up a slide deck, navigate to `Quiz -> Slides` and upload your PDF file.

<Content path="/dashboard/user-guide/common/slide-deck.md"/>


### Audio/Video for Quiz

SkillTree supports embedding video or audio clips into quiz questions, which will be available for playback during the quiz.

#### Videos
<Content path="/dashboard/user-guide/common/videos-intro.md"/>

To configure a video, navigate to a quiz and click the `Add Audio/Video` link next to a question.

::: tip
Note that you can configure a different video for each question.
:::

<Content path="/dashboard/user-guide/common/videos-configure.md"/>

#### Audio

Similarly to videos, users can embed audio clips into their quizzes using the `Add Audio/Video` link. To upload audio files:
1. Navigate to a quiz
2. Click the `Add Audio/Video` link next to a question
3. Select your file using either the Browse button or drag-and-drop functionality

<Content path="/dashboard/user-guide/common/audio.md"/>

#### Video and Audio Downloads for Quiz

<Content path="/dashboard/user-guide/common/media-downloads.md"/>

### Manual Answer Grading

If a quiz has at least 1 ``Input Text`` question then after a quiz taker submits an attempt a quiz administrator will be able to grade the answers for the ``Input Text`` questions.

To do so please navigate to ``Quizzes and Surveys -> Quiz -> Grading`` page.


![page-quiz-grading.png](../../screenshots/admin/page-quiz-grading.png)

A table of quiz attempts containing `Input Text` questions will be displayed. Click the Grade button next to a user to
open the grading interface.

In the grading interface, each answer can be marked as **Correct** or **Wrong**, and you can provide a justification. Once all
answers are graded, the system will finalize the quiz attempt score considering all questions.

Administrators can manually override grades by navigating to the [Runs](/dashboard/user-guide/quizzes-and-surveys.html#runs) page and selecting a specific quiz run. Each
graded Text Input question displays an **Override Grade** button in the top-right corner.

When overriding a grade, the system presents a modal dialog where administrators can:
- Provide an optional justification for the grade change
- Choose whether to notify the user of the grade update

### SI-Powered Grading 
<since project="skills-service" version="4.1" />

SkillTree now supports SI-powered grading for text input questions, enabling automated evaluation of free-form responses using Large Language Models (LLMs). This feature helps reduce the manual grading burden while maintaining consistent and accurate assessment.

**Key Features:**
- **Automated Grading**: Text input answers are automatically graded using SI models
- **Confidence Scoring**: SI provides confidence levels for each grading decision
- **Configurable Thresholds**: Administrators set minimum confidence levels for automatic grading

#### Configuring SI Grading

To enable SI grading for text input questions:

1. Navigate to the ``Quizzes and Surveys -> Quiz -> Questions`` page
2. Click on the **SI Grader** button next to the Input Text question

![component-ai-text-input-grader.png](../../screenshots/admin/component-ai-text-input-grader.png)

Configure the following settings:
| Setting                          | Description                                                                                                       |
|:---------------------------------|:------------------------------------------------------------------------------------------------------------------|
| **SI Grader Enabled**            | Toggle to activate SI-powered grading for text input questions                                                    |
| **Grading Instructions**         | Enter grading instructions, including a preferred answer and any specific criteria for the SI to evaluate answers |
| **Minimum Correct Confidence %** | Set the confidence threshold (1-100%) for automatic grading                                                       |

##### SI Grading Process

When SI grading is enabled:

1. **Automatic Submission**: Text input answers are automatically submitted for SI evaluation after quiz completion
2. **SI Evaluation**: The SI model evaluates each answer using the provided grading instructions 
3. **Confidence Assessment**: The SI provides a confidence score and a justification for each grading decision
4. **Result Processing**: 
   - Answers meeting or exceeding the minimum confidence level are automatically graded as correct
   - Answers below the threshold are graded as incorrect
5. **Final Grading**: The quiz attempt is finalized once all answers are graded (either automatically or manually)

#### SI Grading Preview

While configuring SI grading for your text input questions, you can test and refine your grading configuration using the SI Grading Preview feature. This allows you to enter sample answers and see how the SI model will grade them based on your current settings.

To use the SI Grading Preview, enter a sample answer in the **Answer** field and click the **Test Answers** button.  This will show you the SI's grading decision, confidence level, and justification for each answer based on the current settings.

**What the Preview Shows:**

- **Grading Decision**: Whether the SI would mark the answer as correct or incorrect
- **SI Confidence Level**: The SI's confidence level in its grading decision (0-100%)
- **SI Justification**: The SI's explanation for why it made that particular grading decision

**Using Preview Results to Refine Settings:**

- **Adjust Grading Instructions**: If the SI is consistently grading incorrectly, modify your grading instructions to be more specific
- **Fine-tune Confidence Thresholds**: Based on preview results, adjust your minimum confidence percentage
- **Test Edge Cases**: Try various answer formats, partial answers, and common misconceptions
- **Iterate and Improve**: Continue testing until the SI's grading aligns with your expectations

**Best Practices for Preview Testing:**

- **Use Real User Answers**: Test with actual answers users might provide, not just ideal responses
- **Cover Multiple Scenarios**: Include correct answers, partially correct answers, and completely incorrect answers
- **Validate Consistency**: Ensure similar answers receive similar grading decisions
- **Document Decisions**: Keep notes of which preview results you agree or disagree with for future reference

The SI Grading Preview helps ensure your SI grading configuration will work effectively before deploying it to live quiz attempts, reducing the need for manual corrections after implementation.

#### Monitoring SI Grading

Administrators can monitor SI grading results by visiting the [Runs](/dashboard/user-guide/quizzes-and-surveys.html#runs) page and then selecting the run details button to the right of the user to view details of that particular Quiz/Survey run.
If a failure is encountered, the grading mechanism is designed with resiliency in mind and will continue retrying the
grading for an extended period of time. The number of failed and remaining attempts are displayed both on the [Grading](/dashboard/user-guide/quizzes-and-surveys.html#answer-grading)
and [Runs](/dashboard/user-guide/quizzes-and-surveys.html#runs) pages. In the unlikely event that all attempts are exhausted, the system will email all quiz administrators and
manual grading will be required.

#### Manually Override SI Grade

Administrators can manually override SI grades by navigating to
the [Runs](/dashboard/user-guide/quizzes-and-surveys.html#runs) page and drilling down to a specific quiz run. Each
graded Text Input question displays an "Override Grade" button in the top-right corner of the question section.

When overriding an SI grade, the system presents a modal dialog where administrators can:
- Provide an optional justification
- Choose whether to notify the user of the updated decision
 
#### Best Practices for SI Grading

- **Clear Grading Criteria**: Provide detailed, specific instructions for what constitutes correct answers
- **Appropriate Confidence Thresholds**: Start with conservative thresholds (70-80%) and adjust based on SI performance
- **Regular Review**: Periodically review SI-graded answers to ensure accuracy and consistency

#### Grading Notifications
SkillTree will send email notifications to quiz administrators when grading is requested, and also send email notifications to quiz takers when answers are graded.

Quiz administrators can unsubscribe from notifications by navigating to the ``Quizzes and Surveys -> Quiz -> Grading`` page.

![component-quiz-grading-email-subscriptions.png](../../screenshots/admin/component-quiz-grading-email-subscriptions.png)

The Grading section contains a Subscribed/Unsubscribed toggle on the top-right of the component.


### Quiz Settings

A Quiz has a number of customization parameters, to customize a quiz please navigate to ``Quizzes and Surveys -> Quiz -> Settings`` page.

![Quiz Screenshot](../../screenshots/admin/page-quiz-settings.png)

#### Setting: # of Questions per Quiz Attempt

When enabled, a sub-set of random questions will be presented to the user taking this quiz. 
For example, if there are 10 questions and this setting is set to 5, then each time a user takes this quiz
only 5 random questions will be presented for that quiz attempt. If a user fails a quiz attempt the following attempt
will present another 5 random questions from the available question pool.

#### Setting: Passing Requirement

This setting adjusts the minimum number of questions required to pass this quiz. By default, all questions have to be
answered correctly in order to get the credit.  

#### Setting: Maximum Number of Attempts

By default, users have an unlimited number of attempts to pass a quiz. You can set the maximum number of attempts to 1 or more. 

#### Setting: Randomize Question Order

If enabled, questions are presented in a random order each time the quiz is taken. 

#### Setting: Randomize Answers Order

If enabled, each question's answers are presented in a random order each time the quiz is taken.

#### Setting: Quiz Time Limit

If a time limit is set, users will have a specific duration to complete the quiz. 
If they exceed the time limit, their attempt will be marked as 'Failed'.

#### Setting: Allow Retakes After Completion

With this feature enabled, users can retake quizzes even after achieving a passing score. The system
accurately tracks each successful attempt, providing a comprehensive view of user progress and performance. 

#### Setting: Show Correct Answers On Failure

Enabling this feature will provide the correct answers on failed quiz attempts, allowing users to review and understand
the correct answers, improving their learning and understanding of the material.

#### Setting: Limit Retake to Incorrect Questions

Enabling this feature limits the questions presented to users when retaking a quiz to those that were answered
incorrectly on the previous attempt.

#### Setting: Only Show Hints on Retake Attempts 

Enabling this feature will only display answer hints on subsequent quiz retakes after the first attempt was unsuccessful.

#### Setting: Display Quiz Description During Quiz

Enabling this feature will display the quiz description while the quiz is being taken.

#### Setting: Hide Answers for Completed Quizzes

When enabled, users cannot review their answers after completing the quiz, regardless of whether they passed or failed.
This helps maintain assessment integrity by preventing answer sharing. 

## Survey

A Survey is a data collection technique utilizing one or more questions. Surveys can be associated to a skill or can be
executed independently. Associating a Survey to an existing skill will require completion of that Survey in order to
earn the skill and its points. 
When associated to a skill, the survey is a method to gather feedback about that skill or collect some
pieces of important data related to the skill. 

A Survey currently supports four types of questions:
- [Multiple Choice](#multiple-choice-questions) - Select a single option
- [Multiple Answers](#multiple-answers-questions) - Select one or more options
- [Input Text](#input-text-questions) - Provide a free-form text response
- [Rating](#rating-questions) - Select a star-based rating on a scale of 3 to 10 stars

To administer a survey click the `Manage` button for that survey on the `Quizzes and Surveys` page.

![Quiz Page Screenshot](../../screenshots/admin/page-survey.png)

::: tip
The answer portion of each question can be collapsed or expanded. Use the **Expand All**/**Collapse All** button (`+`/`-`) at the top of the page to control all questions at once, or click the individual expand/collapse icons (`>`/`⌄`) next to each question text.
:::

To add a new question please click the `Question +` button.

![New Questions Modal Screenshot](../../screenshots/admin/modal-new-survey-question.png)

The Question's text supports all the same features that the [Description Editor](/dashboard/user-guide/rich-text-editor.html) currently affords which
includes a generous feature set including attaching or copy-and-pasting screenshots.
Please use the Answer's dropdown to select the type.

::: tip
Use the `Preview` button on the top left below the Survey name in order to see what the survey will look like to your users.
:::

### Rating Questions

Rating questions collect feedback using a star-based scale. This question type is available for surveys, not quizzes. Responses are collected without grading.

To create a Rating question:

1. Click `Question +`, or edit an existing survey question.
2. Select `Rating` from the question type dropdown.
3. Enter the question text and explain what the low and high ends of the scale represent.
4. Select a **Scale** from 3 to 10 stars. The default is 5 stars; no answer options are required.
5. Save the question and use `Preview` to check how it appears to participants.

For example:

```text
Question: How useful was this training? Rate from 1 star (not useful) to 5 stars (very useful).
Scale: 5
```

Participants select a rating from one star up to the configured maximum. There is no correct or incorrect rating.

### Slide Deck for Survey

SkillTree enables seamless integration of PDF-based slide decks directly into surveys, allowing you to enhance training
materials with professionally designed presentations created in tools like PowerPoint and exported as PDFs.

You have two methods to add slide decks:

- **SkillTree Hosted:** Upload PDF files directly using the file upload form (Browse button) or via drag-and-drop
- **Externally Hosted:** Provide a URL to a PDF hosted on an external web server (e.g., https://example.com/slides.pdf)

To set up a slide deck, navigate to `Survey -> Slides` and upload your PDF file.

<Content path="/dashboard/user-guide/common/slide-deck.md"/>

### Audio/Video for Survey

SkillTree supports embedding video or audio clips into survey questions, which will be available for playback during the survey.

#### Videos
<Content path="/dashboard/user-guide/common/videos-intro.md"/>

To configure a video, navigate to a survey and click the `Add Audio/Video` link next to a question.

::: tip
Note that you can configure a different video for each question.
:::

<Content path="/dashboard/user-guide/common/videos-configure.md"/>

#### Audio

Similarly to videos, users can embed audio clips into their surveys using the `Add Audio/Video` link. To upload audio files:
1. Navigate to a survey
2. Click the `Add Audio/Video` link next to a question
3. Select your file using either the Browse button or drag-and-drop functionality

<Content path="/dashboard/user-guide/common/audio.md"/>

#### Video and Audio Downloads for Survey

<Content path="/dashboard/user-guide/common/media-downloads.md"/>

### Survey Settings

A Survey has customization parameters, to customize a survey please navigate to ``Quizzes and Surveys -> Survey -> Settings`` page.

#### Setting: Allow Retakes After Completion

With this feature enabled, users can retake surveys unlimited number of times. The system
accurately tracks each completion, providing a comprehensive view of user progress and performance.

## Copy

Quizzes, surveys and questions can easily be copied. 

To use an existing Quiz/Survey as a template you can easily copy its declarations (questions, settings, etc..) into a brand-new Quiz/Survey.  
To copy a Quiz/Survey please use the ![copy button](./screenshots/copy_btn.png) button available on a quizzes/surveys administration page.
The system will prompt you to enter a new Quiz/Survey name and optionally modify the Quiz/Survey id.

To duplicate a question within the same quiz or survey, use the ![copy button](./screenshots/copy_btn.png) button on its **Questions** page.

### Copy questions to another quiz or survey

You can copy one, several, or all questions to another quiz or survey you administer. Quiz questions can only be copied to another quiz, and survey questions can only be copied to another survey. The original questions stay in place, and you can edit each copy independently.

1. Open the **Questions** page of the quiz or survey you want to copy from.
2. In the **Questions** header above the question list, turn on **Select Questions**. Use the checkbox at the top of each question card to select individual questions, or click **Select All** just above the first question.
3. After selecting at least one question, click **Action** next to **Select Questions** in the header. In the menu, choose **Copy to Another Quiz**. This menu label is the same for quizzes and surveys.
4. In the **Copy Questions** dialog, select the destination from **Copy Question To**, then click **Copy**.

## Results
Summarized quiz/survey results can be located on the Results page (``Quizzes and Surveys -> Quiz/Survey -> Results ``). 

The page features 
- total number of users' attempts
- number of passed and failed attempts
- average quiz/survey runtime
- in the case of quizzes, a bar chart breakdown for each question depicting the difference between the correct and the wrong question attempts
- number of times each answer was selected and its associated selection percentage
- for each answer, an ability to drill down to its history
- Date range filter

::: tip Filter
Quiz results can be filtered by completion date range. To filter results, click the date range input in the top right
corner of the quiz results page and click the "Apply" button.
:::

::: warning Good to know
Please note that only the completed quizzes/surveys are shown on this page, if you are looking for `In Progress`
runs please visit [Runs](/dashboard/user-guide/quizzes-and-surveys.html#runs) page.
:::

![Quiz Results Page Screenshot](../../screenshots/admin/page-quiz-results.png)

## Runs
To track individual quiz/survey attempts, visit the **Runs** page (`Quizzes and Surveys → Quiz/Survey → Results`). Each row represents a single quiz or survey attempt by a user.

![component-quiz-runs-table.png](../../screenshots/admin/component-quiz-runs-table.png)

**Runs Table Features:**
- **User** - The user who attempted the quiz/survey
- **Status** - Current state: **Passed**, **Failed**, or **Needs Grading**
- **Started** - Date and time when the attempt began
- **Actions** - Delete button to remove the attempt
- **Runtime** - (Optional) Time taken to complete the quiz/survey
- **Results** - (Optional) Number of correct answers out of total questions

::: tip Tips
- The runs table can be filtered by user to find specific attempts.
- To export quiz runs, click the `Export` button at the top of the table.
- Optional fields can be added and removed using the dropdown above the table.
:::

Click the **run details button** next to a user to view comprehensive information about that specific quiz/survey attempt.

![Quiz Single Run Page Screenshot](../../screenshots/admin/page-quiz-single-result.png)

::: tip 
Quiz results will depict selected answer(s) and their correctness status. Survey results will simply display which answers were selected.
:::

## Global Runs

To view runs across all of the Quizzes and Surveys that you are an administrator for, please navigate to `Projects -> Quiz/Survey Runs`.

![page-global-quiz-runs.png](../../screenshots/admin/page-global-quiz-runs.png)

**Runs Table Features:**
- **User** - The user who attempted the quiz/survey
- **Name** - The name of the quiz/survey
- **Type** - Whether this is a quiz or survey
- **Status** - Current state: **Passed**, **Failed**, **In Progress**, **Completed** or **Needs Grading**
- **Started** - Date and time when the attempt began
- **Runtime** - (optional) Time taken to complete the quiz/survey
- **Results** - (optional) Number of correct answers out of total questions

::: tip Tips
- To export quiz runs, click the `Export` button at the top of the table.
- Optional fields can be added and removed using the dropdown above the table.
::: 

### Configuring Included Quizzes

There are times where you may have a number of quizzes and surveys that you do not want to include in the overall
progress page, metrics, and quiz runs pages.

There is a very easy way to include or exclude quizzes and surveys from your view. Please note the configuration
button within the assessment information card at the top of the page.

Clicking on the settings button will open a modal where you can select the quizzes and surveys that you want to include
in the overall progress page, metrics, and quiz runs pages.

For example, for quizzes and surveys:

![component-configure-quiz-metrics-inclusions.png](../../screenshots/admin/component-configure-quiz-metrics-inclusions.png)

Select one or more items to exclude or include, then use the controls in the middle to move the items between inclusion and exclusion lists.

::: tip
- Please note that these inclusion/exclusion settings are user-specific and will only apply to you.
- Please note that these settings apply to multiple pages, including the Global Metrics, Overall Users Progress and Global Quiz and Survey Runs.
:::

## Skill Association

A Quiz/Survey association to an existing skill requires successful completion of that Quiz/Survey
in order to earn the skill and its points. In the case of a quiz, then the quiz serves as the skill's knowledge check.
On the other hand associating a survey is method to get feedback about that skill or collect some pieces of important
data related to the skill.

::: tip
Did you know, you can use **SkillTree's SI Assistant** to auto generate new quizzes for existing skills amd associate the new quiz with the skill, [Learn more](/dashboard/user-guide/ai-assistant.html#ai-powered-quiz-generation-for-a-skill)
:::


To make a quiz-to-skill association when creating or editing a skill
1. select ``Self Reporting`` checkbox
1. then select ``Quiz/Survey``

![New Skill Modal Screenshot](../../screenshots/admin/modal-new-skill_self-report-checked.png)

To configure a Quiz-based or a Survey-based skill please select `Quiz/Survey` option and then use the drop-down to locate one of
the available Quizzes or Surveys.

![Quiz Skill Configuration Screenshot](../../screenshots/admin/component-quiz-skill.png)

::: tip Useful Tips
A Quiz or a Survey can be associated to more than one skill in one or more project(s). 
:::

A quiz/survey administrator can easily view which skills the quiz/survey is associated with by navigating 
to the Skills page in that particular quiz/survey (``Quizzes and Surveys -> Quiz/Survey -> Skills ``)
![Quiz Skills Page Screenshot](../../screenshots/admin/page-quiz-skills.png):

The **Associated Skills** table lists each skill's project ID, name, and skill ID. Use the **Skill Filter** to find skills by name. For projects you can administer, the project ID and skill name link to their administration pages.

For projects you cannot administer, a **Contact** button appears next to the project ID. Click **Contact**, enter a message, and click **Send** to email that project's administrators. This lets quiz and survey administrators coordinate changes to associated training content with the administrators who manage it.

## Access

The Quiz/Survey Access page supports adding or removing Quiz Administrators. To add and remove Administrators
please navigate to ``Quiz/Survey -> Access`` page.

![Quiz Access Page Screenshot](../../screenshots/admin/page-quiz-access.png)

## Activity History

The Activity History feature provides a comprehensive record of all administrative changes made to this quiz/survey.

<Content path="/dashboard/user-guide/common/activity-history.md"/>
