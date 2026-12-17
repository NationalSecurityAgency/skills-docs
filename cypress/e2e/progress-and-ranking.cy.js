/// <reference types="cypress" />

context('Progress and Ranking: Generate Screenshots', () => {

  const displayWidth = 1200;
  beforeEach(() => {
    cy.viewport(displayWidth, 900);
    cy.stubEmailAvailable();
    cy.login();

    cy.addToMyProjects('movies');
    cy.addToMyProjects('shows');

    cy.intercept('GET', '/public/config', (req) => {
      req.reply((res) => {
        const conf = res.body;
        conf.disableScrollToTop = true
        conf.disableEncouragementsConfetti = true
        res.send(conf);
      });
    }).as('getConfig');
  });

  it('Gen Select My Projects', () => {
    cy.viewport(1300, 900);
    cy.visit('/progress-and-rankings/manage-my-projects')
    cy.get('[data-cy="discoverProjectsTable"]').within(() => {
      cy.get('[data-cy="removeBtn-movies"]').should('be.visible');
      cy.get('[data-cy="removeBtn-shows"]').should('be.visible');
      cy.get('[data-cy="contactOwnerBtn_movies"]').should('be.visible');
      cy.get('[data-cy="contactOwnerBtn_shows"]').should('be.visible');
    });
    cy.snap('page-progress-and-rankings-manage-my-projects');
  })

  it('Gen Progress and Ranking page', () => {
    cy.visit('/progress-and-rankings')
    cy.snap('page-progress-and-rankings');
  })

  it('Gen View Usage page', () => {
    cy.visit('/progress-and-rankings/my-usage')
    cy.wait(5000)
    cy.snap('page-progress-and-rankings-view-my-usage');
  });

  it('My Rank Page', () => {
    cy.visit('/progress-and-rankings/projects/movies/rank')
    cy.get('[data-cy="myRankPositionStatCard"] [data-cy="mediaInfoCardTitle"]').should('be.visible')
    cy.get('[aria-label="Ranked number 1"]').should('be.visible')
    cy.snap('page-progress-and-rankings-my-rank', '#mainContent2');
  });

  it('My Badges Page', () => {
    cy.visit('/progress-and-rankings/projects/movies/badges')
    cy.get('[data-cy="achievedBadges"]').should('be.visible')
    cy.get('[data-cy="availableBadges"] [data-cy="badgeTitle"]').should('be.visible')
    cy.snap('page-progress-and-rankings-my-badges', '#mainContent2');
  });


  it('Gen View Badges page', () => {
    cy.visit('/progress-and-rankings/my-badges')
    cy.snap('page-progress-and-rankings-badges');
    cy.get('[data-cy="filterBtn"]').click();

    cy.get('[data-cy="filterMenu"]').should('be.visible');
    cy.snap('component-progress-and-rankings-badge-filter', '[data-cy="filterBtn"]');

  });

  const closeProjectCelebrations = () => {
    const closeButton = '[data-cy="closeCelebrationMsgBtn"]';
    const projectDisplay = '[data-cy="skillsDisplayHome"]';

    cy.get(projectDisplay).then(($display) => {
      const $closeButtons = $display.find(closeButton);
      if ($closeButtons.length) {
        cy.wrap($closeButtons).each(($button) => {
          cy.wrap($button).click();
        });
      }
    });
    cy.get(`${projectDisplay} ${closeButton}`).should('not.exist');
  };

  it('Gen Skills Display - project', () => {
    cy.viewport(1440, 900);
    cy.visit('/progress-and-rankings/projects/movies');
    cy.wait('@getConfig');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="pointHistoryChart-animationEnded"]')
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="subjectTileBtn"]').should('have.length', 6);
    cy.get('[data-cy="contactOwnerBtn"]').should('be.visible');
    closeProjectCelebrations();
    cy.snap('client-display-proj', '[data-cy="skillsDisplayHome"]');
  });

  it('Capture the Movies project and its subjects in Compact view', () => {
    const projectDisplay = '[data-cy="skillsDisplayHome"]';
    const toggle = '[data-cy="progressViewExpandCollapseButton"]';
    const compactOverview = '[data-cy="compactProgressOverview"]';
    const preferenceMessage = '[data-cy="progressViewPreferenceMessage"]';

    cy.viewport(1440, 900);
    cy.visit('/progress-and-rankings/projects/movies');
    cy.wait('@getConfig');
    cy.get(toggle).should('be.visible').and('be.enabled').then(($toggle) => {
      // The screenshot account may already default to Compact view.
      if ($toggle.attr('aria-expanded') === 'true') {
        // Let Chart.js finish rendering before collapsing the expanded overview.
        cy.get('[data-cy="pointHistoryChart-animationEnded"]').should('exist');
        cy.get(toggle).click();
        cy.get(`${preferenceMessage} button[aria-label="Close"]`).click();
        cy.get(preferenceMessage).should('not.exist');
      }
    });

    cy.get(compactOverview).should('be.visible');
    cy.get(`${compactOverview} [data-cy="compactMetric-rank"]`).should('not.have.attr', 'aria-busy');
    cy.get(`${compactOverview} [data-cy="viewLearningPathLink"]`).should('be.visible');
    cy.get(`${projectDisplay} [data-cy="subjectTileBtn"]`).should('have.length', 6);
    cy.get('[data-cy="contactOwnerBtn"]').should('be.visible');
    closeProjectCelebrations();
    cy.snap('client-display-proj-compact', projectDisplay);
  });

  it('Gen Skills Display - Learning Path', () => {
    cy.viewport(1200, 1800);
    cy.visit('/progress-and-rankings/projects/movies/learning-path');
    cy.wait('@getConfig');
    cy.get('[data-cy="learningPathTotalRows"] [data-cy="skillsBTableTotalRows"]').should('have.text', '7')
    cy.snap('client-display-learning-path', '[data-cy="skillsDisplayHome"]');
  });

  it('Gen Skills Display - my rank', () => {
    cy.visit('/progress-and-rankings/projects/movies/rank');
    cy.get('[data-cy="skillsDisplayHome"]').contains('My Rank');
    cy.get('[data-cy="levelBreakdownChart-animationEnded"]')
    cy.get('[data-cy="userColumn"]').should('have.length', 10);
    cy.snap('client-display-rank', '[data-cy="skillsDisplayHome"]');
  });

  it('Gen Skills Display - subject', () => {
    const clipScreenshot = { x: 0, y: 0, width: displayWidth, height: 1800 };
    cy.visit('/progress-and-rankings/projects/movies/subjects/Family');
    cy.wait('@getConfig');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="pointHistoryChart-animationEnded"]')
    cy.get('[data-cy="skillProgress_index-0"]')
    cy.snap('client-display-subject', '[data-cy="skillsDisplayHome"]', { clip: clipScreenshot });

    cy.visit('/progress-and-rankings/projects/movies/subjects/Comedy');
    cy.wait('@getConfig');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="pointHistoryChart-animationEnded"]')
    cy.get('[data-cy="skillProgress_index-0"]')
    cy.snap('client-display-subject-comedy', '#mainContent2', { clip: clipScreenshot });


    cy.get('[data-cy="skillsDisplayHome"] [data-cy=toggleSkillDetails]').click()
    cy.get('[data-cy="skillsDisplayHome"]').contains('Overall Points Earned');
    cy.snap('client-display-subject-expandedSkills', '[data-cy="skillsDisplayHome"]', { clip: clipScreenshot });
  });

  it('Gen Skills Display - single skill group', () => {
    cy.visit('/progress-and-rankings/projects/movies/subjects/Action');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="pointHistoryChart-animationEnded"]')
    cy.get('[data-cy="skillProgress_index-0"]')

    cy.snap('client-display-single-skill-group', '#skill-GuardiansoftheGalaxyGroupId');
  });

  it('Gen Skills Display - badge page', () => {
    cy.visit('/progress-and-rankings/projects/movies/badges/TheTwilightCollection');
    cy.get('[data-cy="badge_TheTwilightCollection"]').should('be.visible')
    cy.get('[data-cy="skillProgress_index-0"]')

    cy.snap('client-display-badge-page', '#mainContent2');
  });

  it('Gen Skills Display - skill page - avatar', () => {
    cy.visit('/progress-and-rankings/projects/movies/subjects/Action/skills/Avatar');
    cy.get('[data-cy="skillProgressTitle"]').should('be.visible')

    cy.snap('client-display-skill-page-avatar', '#mainContent2');
  });

  it('Gen Skills Display - Up Next learning path link', () => {
    const skillId = 'HarryPotterandthePhilosophersStone';
    const learner = 'learning-path-screenshot@email.com';
    const day = 24 * 60 * 60 * 1000;
    const now = Date.now();

    cy.request('POST', '/logout');
    cy.register(learner, 'password', 'Learning Path', 'Learner');
    cy.login();

    // Use older events so the achievement banner doesn't obscure the screenshot.
    [10, 9, 8].forEach((daysAgo) => {
      cy.request('POST', `/api/projects/movies/skills/${skillId}`, { userId: learner, timestamp: now - daysAgo * day });
    });
    cy.request('POST', '/logout');
    cy.login(learner);

    cy.visit(`/progress-and-rankings/projects/movies/subjects/Family/skills/${skillId}`);
    cy.get('[data-cy="achievementDate"]').should('be.visible');
    cy.get('[data-cy="nextLearningPathHint"]').should('be.visible').and('contain.text', 'Up Next');
    cy.get('[data-cy="nextLearningPathHintItem_HarryPotterandtheChamberofSecrets"]').should('be.visible');
    const content = '#mainContent2';
    cy.get('[data-cy="achievementAndNextStep"]').then(($row) => {
      const { top } = $row.closest(content)[0].getBoundingClientRect();
      const { bottom } = $row[0].getBoundingClientRect();
      cy.snap('client-display-learning-path-up-next', content, {
        clip: { x: 0, y: 0, width: displayWidth, height: Math.ceil(bottom - top) + 4 },
      });
    });
  });

  it('self report honor tag', () => {
    cy.visit('/progress-and-rankings/projects/movies/subjects/Comedy/skills/MonstersInc');
    cy.get('[data-cy="skillProgressTitle"]').should('be.visible')

    cy.snap('client-display-page-honor-tag', '#mainContent2');
    cy.snap('client-display-self-report-honor-tag', '[data-cy="skillProgressTitle-MonstersInc"]');
  })

  it('prerequisites card shows the graph', () => {
    // Cypress needs the entire canvas in the viewport to capture it.
    cy.viewport(displayWidth, 1800);
    cy.visit('/progress-and-rankings/projects/movies/subjects/Action/skills/TheAvengers');
    cy.get('[data-cy="prerequisitesGraph"]').should('have.attr', 'data-render-ready', 'true');
    cy.get('[data-cy="prerequisitesGraph"] canvas').should('be.visible');

    cy.snap('client-display-card-prerequisites', '[data-cy="prerequisitesCard"]');
  });

  it('Gen Skills Display - skill with depts', () => {
    cy.visit('/test-skills-display/movies/subjects/Family/skills/HarryPotterandtheGobletofFire');
    cy.get('[data-cy="skillLink-movies-HarryPotterandthePhilosophersStone"]')
    cy.wait(5000)
  });

  it('Gen Self Report Skill', () => {
    cy.viewport(1100, 1000);
    cy.visit('/test-skills-display/movies/subjects/Family/skills/FindingNemo');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="requestApprovalBtn"]');
    cy.snap('client-display-skills-selfReport', '[data-cy="skillsDisplayHome"]');
  })

  it('Gen Themed pages', () => {
    cy.visit('/test-skills-display/movies?enableTheme=true');
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="pointHistoryChart-animationEnded"]')
    cy.get('[data-cy="skillsDisplayHome"] [data-cy="subjectTileBtn"]').should('have.length', 6);
    cy.get('[data-cy="closeCelebrationMsgBtn"]').each(($button) => {
      cy.wrap($button).click()
    })
    cy.snap('client-display-themed-proj', '[data-cy="skillsDisplayHome"]');
  })

  const quizProjectId = 'quizzesAndSurveys';

  const createIfMissing = (collection, idKey, id, attributes) => {
    return cy.request(collection).then(({ body }) => {
      if (!body.some((item) => item[idKey].toLowerCase() === id.toLowerCase())) {
        return cy.request('POST', `${collection}/${id}`, { [idKey]: id, ...attributes });
      }
    });
  };

  // The screenshot server can have Movies and Shows without the optional quiz dataset.
  const ensureQuizSkill = ({ quizId, name, type, subjectId, subjectName, skillName, questions }) => {
    const quizAdmin = `/admin/quiz-definitions/${quizId}`;
    const projectAdmin = `/admin/projects/${quizProjectId}`;

    createIfMissing('/app/quiz-definitions', 'quizId', quizId, { name, type });
    cy.request(`${quizAdmin}/questions`).then(({ body }) => {
      questions.slice(body.questions.length).forEach(({ question, options, correctIndex }) => {
        cy.request('POST', `${quizAdmin}/create-question`, {
          question,
          questionType: 'SingleChoice',
          answers: options.map((answer, index) => ({ answer, isCorrect: index === correctIndex })),
        });
      });
    });

    // The admin project list can omit existing projects that aren't pinned.
    cy.request('POST', '/app/projectExist', { projectId: quizProjectId }).then(({ body: exists }) => {
      if (!exists) {
        return cy.request('POST', `/app/projects/${quizProjectId}`, { name: 'Surveys and Quizzes Skills' });
      }
    });
    createIfMissing(`${projectAdmin}/subjects`, 'subjectId', subjectId, { name: subjectName });
    createIfMissing(`${projectAdmin}/subjects/${subjectId}/skills`, 'skillId', `${quizId}Skill`, {
      name: skillName,
      pointIncrement: 100,
      numPerformToCompletion: 1,
      selfReportingType: 'Quiz',
      quizId,
    });
    cy.request('POST', `${projectAdmin}/settings/production.mode.enabled`, {
      projectId: quizProjectId,
      setting: 'production.mode.enabled',
      value: 'true',
    });
  };

  it('Take quiz', () => {
    const quizId = 'ShortScienceQuiz';
    const subjectId = 'scienceQuizzes';
    const display = '[data-cy="skillsDisplayHome"]';
    const start = '[data-cy="startQuizAttempt"]';
    const firstQuestion = '[data-cy="question_1"]';

    ensureQuizSkill({
      quizId, name: 'Short Science Quiz', type: 'Quiz', subjectId, subjectName: 'Science', skillName: 'Short Science',
      questions: [
        { question: 'Why does a spoon in a glass of water look bent?', options: ['Light is refracted.', 'Light is conducted.', 'Light is absorbed.'], correctIndex: 0 },
        { question: 'How does a string carry sound between two paper cups?', options: ['It stretches.', 'It vibrates.', 'It is strong.'], correctIndex: 1 },
      ],
    });
    cy.visit(`/test-skills-display/${quizProjectId}/subjects/${subjectId}/skills/${quizId}Skill`);
    cy.get(`${display} [data-cy="takeQuizBtn"]`).click();
    // A previous screenshot run can leave an attempt in progress.
    cy.get(`${display} ${start}, ${display} ${firstQuestion}`).first().should('be.visible').then(($element) => {
      if ($element.is(start)) {
        cy.wrap($element).click();
      }
    });

    [1, 2].forEach((number) => {
      const answer = `${display} [data-cy="question_${number}"] [data-cy="answer_${number}"]`;
      cy.get(answer).should('be.visible').then(($answer) => {
        if (!$answer.find('[data-cy="selected_true"]').length) {
          cy.wrap($answer).click();
        }
      });
      cy.get(`${answer} [data-cy="selected_true"]`).should('exist');
    });
    cy.snap('client-display-quiz-run', display);
  });

  it('quiz grading attempts page', () => {
    const quizId = 'WhichTVcharacterareyou';
    const name = 'Which TV character are you?';
    const learner = 'user1@email.com';
    const table = '[data-cy="myQuizAttemptsTable"]';
    ensureQuizSkill({
      quizId, name, type: 'Survey', subjectId: 'surveys', subjectName: 'Surveys', skillName: name,
      questions: [
        { question: 'Which Golden Girl are you?', options: ['Blanche Devereaux', 'Sophia Petrillo', 'Rose Nylund', 'Dorothy Zbornak'] },
        { question: 'Which Friend are you?', options: ['Rachel', 'Phoebe', 'Ross', 'Monica', 'Chandler', 'Joey'] },
        { question: 'Which Seinfeld character are you?', options: ['Kramer', 'George Costanza', 'Elaine Benes', 'Newman', 'Jerry Seinfeld'] },
      ],
    });
    cy.request('POST', '/logout');
    cy.register(learner, 'password', 'Quiz', 'Learner');
    cy.login(learner);
    cy.request({
      url: '/api/quizAttempts',
      qs: { quizNameQuery: name, limit: 10, page: 1, orderBy: 'started', ascending: false },
    }).then(({ body }) => {
      if (!body.data.some((attempt) => attempt.quizId === quizId)) {
        const attemptUrl = `/api/quizzes/${quizId}/attempt`;
        cy.request('POST', attemptUrl, { projectId: quizProjectId, skillId: `${quizId}Skill` }).then(({ body: attempt }) => {
          attempt.questions.forEach(({ answerOptions }) => {
            cy.request('POST', `${attemptUrl}/${attempt.id}/answers/${answerOptions[0].id}`, { isSelected: true });
          });
          cy.request('POST', `${attemptUrl}/${attempt.id}/complete`);
        });
      }
    });

    cy.visit('/progress-and-rankings/my-quiz-attempts');
    cy.get(table).contains('[data-cy="viewQuizAttempt"]', name).should('be.visible');
    cy.snap('page-my-quiz-attempts');
    cy.get(table).contains('[data-cy="viewQuizAttempt"]', name).click();
    cy.get('[data-cy="quizName"]').should('have.text', name);
    cy.snap('page-my-quiz-single-attempt');
  });

  it('training wide search modal', () => {
    cy.visit('/progress-and-rankings/projects/shows')
    cy.get('[data-cy="skillsDisplaySearchBtn"]').click()
    cy.get('[data-cy="trainingSearchDialog"]').should('be.visible')

    cy.snap('component-training-wide-search', '[data-cy="trainingSearchDialog"]');
  })

  it('contact form', () => {
    cy.visit('/progress-and-rankings/projects/movies/')
    cy.get('[data-cy="contactOwnerBtn"]').click()
    cy.discardRestoredForm('[data-cy="contactProjectOwnerDialog"]');
    cy.get('[data-cy="contactProjectOwnerDialog"]').contains('Send your message to the administrators of Movies training').should('be.visible');
    cy.snap('contact_admins_form', '[data-cy="contactProjectOwnerDialog"]');
  })

  it('Gen Project Tag pages', () => {
    cy.intercept('GET', `/api/projects/movies/tags/summary`)
      .as('loadSkillTagsSummary')

    cy.intercept('GET', `/api/projects/movies/tags/harrypottercollection/summary`)
      .as('loadSingleSkillTagSummary')
    cy.visit('/progress-and-rankings/projects/movies');
    cy.wait('@getConfig');
    cy.snap('skill-tags-list', '[data-cy="skillTags"]');

    cy.get('[data-cy="viewProjectTagsBtn"]').click()
    cy.wait('@loadSkillTagsSummary')
    cy.snap('page-skill-tags');

    cy.get('[data-cy="tagLink-harrypottercollection"]').click()
    cy.wait('@loadSingleSkillTagSummary')
    cy.snap('page-skill-tag');
  });

})
