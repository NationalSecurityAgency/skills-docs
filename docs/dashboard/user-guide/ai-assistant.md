# SI Assistant <since project="skills-service" version="4.0" />

SkillTree's SI Assistant is a powerful tool that helps administrators create high-quality learning content quickly and efficiently. The SI Assistant is integrated throughout the SkillTree Dashboard, providing automated content generation for various components of your learning ecosystem.

<conditional visibilityFlag="showInstallGuide">

::: warning
SkillTree SI Assistant is disabled by default and must be enabled via Configuration Properties. Please visit the [SI Assistant Configuration Settings](/dashboard/install-guide/config.html#ai-assistant-configuration) to learn more.
:::

</conditional>

## Key Features

### 1. Content Generation
- **Project Descriptions**: Generate comprehensive project overviews
- **Subject Descriptions**: Create detailed subject area descriptions
- **Skill Descriptions**: Develop clear and concise skill definitions
- **Badge Descriptions**: Craft engaging badge descriptions that motivate learners
- **Quiz Descriptions**: Create informative quiz introductions and instructions

### 2. Quiz Generation
- **Single Question Generation**: Get SI-powered suggestions for individual quiz questions
- **Complete Quiz Creation**: Automatically generate full quizzes based on skill descriptions
- **Multiple Question Types**: Supports various question formats including multiple choice, true/false, and more

## Getting Started

The SI Assistant is available throughout the SkillTree Dashboard wherever content creation is required. Look for the SI Assistant button ![SI Assistant Button](../../screenshots/admin/ai-assistant-button.png) in the following areas:

1. Project, Subject, Skill, and Badge description editors
2. Quiz generation for a Skill
3. Individual Question generation for an existing Quiz

## SI-Powered Description Generation

The SI Assistant can help you create clear, concise, and engaging descriptions for various components in your SkillTree learning ecosystem. This feature is particularly useful when you need to quickly generate professional-quality content for:

- Project overviews
- Subject area descriptions
- Skill definitions
- Badge descriptions

### How to Generate Descriptions

1. Navigate to the component you want to describe (Project, Subject, Skill, Badge, or Quiz)
2. Click the `SI Assistant` button in the description editor
3. Enter a brief prompt about what you'd like the description to include
4. Click `Send` or press Enter
5. Review the generated content
6. Click `Use Generated Value` to apply it to your description

![SI Generated Skill Description](../../screenshots/admin/ai-gen-new-skill-description.png)

### Tips for Best Results

- **Be specific** in your prompt to get more relevant results
- **Include key terms** that should appear in the description
- **Mention the tone** you prefer (e.g., "professional," "conversational," "technical")
- **Specify the length** if you have requirements (e.g., "brief 2-3 sentence description")

The SI will generate a well-structured description that you can further customize as needed. You can generate multiple versions until you find one that fits your needs.

## SI-Powered Quiz Generation for a Skill

The SI Assistant can automatically generate a complete quiz for any skill based on its description. This powerful feature saves time and ensures your quizzes are directly aligned with the skill's learning objectives.

### How to Generate a Quiz for a Skill

1. Navigate to the skill you want to create a quiz for
2. In the Self Report section, next to "Generate a Quiz for this skill using SI", click the `SI Assistnant` button
   ![SI Generated Quiz for Skill Button](../../screenshots/admin/ai-gen-new-quiz-for-skill-button.png) 
3. The SI will analyze the skill's description and generate appropriate quiz questions
4. Optionally add additional instructions and click the `Generate` button or press Enter
5. Review and customize the generated quiz as needed
6. Click the `Use Generated Quiz` button to save the quiz to make it available for learners

::: tip Prerequisites
- The skill **must** have an existing description (more detailed descriptions yield better quiz questions)
- The skill cannot already be configured for self reporting
:::

![SI Generated Quiz for Skill](../../screenshots/admin/ai-gen-new-quiz-for-skill.png)

### What's Included in the Generated Quiz

- Multiple choice questions covering key concepts
- A mix of difficulty levels
- Answers that test understanding of the skill
- Clear, concise question wording

### Tips for Best Results

- Ensure your skill description is detailed and accurate
- Include key terms and concepts you want to be tested
- Review and edit the generated questions to ensure they match your expectations

The generated quiz will be automatically associated with the skill and can be further customized in the quiz editor.

## SI-Powered Single Quiz Question Generation

SkillTree's SI Assistant can help you quickly generate individual, high-quality quiz questions based on your topic. This feature is especially useful when you need to create multiple questions or want suggestions for different question types.

To generate a question using SI:

1. Click the `SI Assistant` button in the question editor
2. Enter a topic or concept in the input field (e.g., "Off sides in ice hockey")
3. Click `Send` or press Enter
4. The SI will generate a complete question with answers
5. Review and edit the generated content as needed
6. Click `Use This Content` to apply it to your question

[//]: # (![SI Assistant Button]&#40;../../screenshots/admin/ai-assistant-button.png&#41;)

![SI Generated Question](../../screenshots/admin/ai-gen-new-question.png)

## Customizing SI Model Settings

The SI Assistant allows you to customize the behavior of the SI model to better suit your needs. You can access these settings to adjust the model's creativity level or switch between different SI models.

### Accessing Model Settings

1. Click the `SI Assistant` button in any supported interface
2. Look for the gear/settings icon in the SI Assistant dialog ![SI Model Settings Button](../../screenshots/admin/ai-model-settings-button.png)
3. Click the settings icon to reveal the model configuration options

### Available Settings

#### Model Selection
- Choose the model from a dropdown list of all available models

#### Creativity Level
Adjust the temperature setting to control the SI's creativity:

- **Analytical (0.0)**: More focused and deterministic responses
- **Neutral (0.5)**: Balanced between creativity and accuracy
- **Creative (1.0)**: More varied and imaginative responses


![SI Model Settings](../../screenshots/admin/ai-model-settings.png)
*Customizing model behavior*

### When to Adjust Settings

- **For factual content**: Use Analytical mode
- **For brainstorming**: Try Creative mode
- **For most tasks**: The default Neutral setting works well

Your settings will be remembered for future SI Assistant sessions.

## SI-Powered Grading <since project="skills-service" version="4.1" />

Transform your grading workflow with intelligent SI assistance for Input Text questions. This feature significantly reduces the effort of manual grading while delivering consistent, accurate assessments with complete transparency.

Key Features:
- **Smart SI Grading** - Automatic evaluation with confidence scores and detailed reasoning explanations
- **Flexible Override Options** - Manual grade override with optional user email notifications
- **SI Grading Preview** - Administrative testing function to preview how SI will grade different answer variations

::: tip Ready to dive deeper?
Check out the comprehensive [SI-Powered Grading](/dashboard/user-guide/quizzes-and-surveys.html#ai-powered-grading) guide in our Quizzes and Surveys documentation.
:::
