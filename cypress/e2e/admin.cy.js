/// <reference types="cypress" />

context('Admin: Generate Screenshots', () => {

    const displayWidth = 1200;
    beforeEach(() => {
        cy.viewport(displayWidth, 900);
        cy.register('bob1@email.org', 'password', 'Bob', 'Smith')
        cy.login();

        cy.intercept('GET', '/public/config', (req) => {
            req.reply((res) => {
                const conf = res.body;
                conf.disableScrollToTop = true;
                conf.enableOpenAIIntegration = true;
                res.send(conf);
            });
        }).as('loadConfig');
    });

    it('Gen Projects pages', () => {
        // projects page
        cy.visit('/administrator')
        cy.get('[data-cy="projectCard_movies"]');
        cy.get('[data-cy="projectCard_shows"]');
        cy.snap('page-projects');

        // new project modal
        cy.get('[data-cy="newProjectButton"]').click();
        cy.get('[data-cy="projectName"]');
        cy.snap('modal-projects-new_project', '.p-dialog')
    })

    it('Gen Projects pages for non-root user', () => {
        cy.request('POST', '/logout');
        cy.login('user5@email.com');
        cy.visit('/administrator')
        cy.get('[data-cy="projectCard_movies"]');
        cy.get('[data-cy="projectCard_shows"]');
        cy.snap('page-projects-not-root');
    })

    it('Gen User Progress Table', () => {
        cy.visit('/administrator/projects/movies/users')
        cy.contains('[data-cy="usersTable"] [data-cy="progressLevels"]', 'Current Level:').should('be.visible');
        cy.get('[data-cy="projectLastReportedSkillValue"]').should('be.visible');

        cy.get('[data-cy="usersTable"] [data-pc-name="pcrowperpagedropdown"]').click();
        cy.contains('[data-pc-section="option"]', /^5$/).click();
        cy.get('[data-cy="usersTable"] tbody tr[data-p-index]').should('have.length', 5);

        cy.snapWithRoundedWidth('component-user_progress_table', '#mainContent2');
    })

    it('Users Archive component', () => {
        // projects page
        cy.visit('/administrator/projects/movies/users')
        cy.get('[data-cy="usersTable"] [data-p-index="0"] [data-pc-name="pcrowcheckbox"]').click()
        cy.get('[data-cy="usersTable"] [data-p-index="1"] [data-pc-name="pcrowcheckbox"]').click()
        cy.snapWithRoundedWidth('component-users_table_ready_to_archive', '#mainContent2');
        cy.get('[data-cy="archiveUsersTableBtn"]').click()

        cy.get('[data-cy="userArchiveBtn"]').click()
        cy.get('[data-cy="userArchiveTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '2')
        cy.snap('component-users_archive', '#mainContent2');
    })

    it('Gen Projects pages - dark mode', () => {
        cy.request('POST', '/app/userInfo/settings', [{
            'settingGroup': 'user.prefs',
            'value': true,
            'setting': 'enable_dark_mode',
            'lastLoadedValue': 'true',
            'dirty': true
        }]);
        // projects page
        cy.visit('/administrator/projects/movies')
        cy.get('[data-cy="projectLastReportedSkillValue"]');
        cy.get('[data-cy="manageBtn_Action"]');
        cy.snap('page-project-dark-mode');

        cy.request('POST', '/app/userInfo/settings', [{
            'settingGroup': 'user.prefs',
            'value': false,
            'setting': 'enable_dark_mode',
            'lastLoadedValue': 'true',
            'dirty': true
        }]);
    })

    it('Gen Subject page with custom viewport', () => {
        // use custom ratio
        cy.viewport(1450, 800);

        // subjects page
        cy.visit('/administrator/projects/movies')
        cy.get('[data-cy="subjectCard-Action"]');
        cy.snap('page-subjects');

        // badges page
        cy.clickNav('Badges');
        cy.get('[data-cy="manageBtn_DespicableMeCollection"]');
        cy.snap('page-badges');
    });

    it('New Subject modal', () => {
        cy.viewport(1400, 950);

        cy.visit('/administrator/projects/movies')
        cy.get('[data-cy="subjectCard-Action"]');
        cy.get('[data-cy="btn_Subjects"]').click()
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.get('[data-cy="subjectName"]')
        cy.wait(2000)
        cy.snap('modal-subjects-new_subject', '.p-dialog')
    });

    it('New Badge modal', () => {
        cy.viewport(1400, 1200);

        cy.visit('/administrator/projects/movies/badges')
        cy.get('[data-cy="btn_Badges"]').click();
        // cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.get('[data-cy="name"]')
        cy.snap('modal-badges-new_badge', '.p-dialog')
    });

    it('New Skill modals', () => {
        cy.viewport(1200, 2000);
        // new skill modal
        cy.visit('/administrator/projects/movies/subjects/Action/');
        cy.get('[data-cy="newSkillButton"]').click();
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.wait(1000)
        cy.get('[data-cy="skillName"]').clear()
        cy.get('[data-cy="skillName"]').type('Test Skill')
        cy.wait(1000)

        cy.snap('modal-skills-new_skill', '.p-dialog')
    })

    it('New Skill modals - ai dialog', () => {
        cy.intercept('GET', '/public/config', (req) => {
            req.reply((res) => {
                const conf = res.body;
                conf.enableOpenAIIntegration = true;
                res.send(conf);
            });
        }).as('getConfig');
        cy.intercept('POST', '/admin/projects/movies/subjects/Action/skills/HowtoPlayChessSkill').as('saveSkill')
        cy.viewport(1200, 2000);
        // new skill modal
        cy.visit('/administrator/projects/movies/subjects/Action/');
        cy.get('@getConfig')
        cy.get('[data-cy="newSkillButton"]').click();
        cy.get('[data-cy="skillName"]').clear()
        cy.get('[data-cy="skillName"]').type('How to Play Chess')
        // cy.wait(1000)
        cy.get('[data-cy="aiButton"]').click()
        cy.get('[data-cy="instructionsInput"]').type('A brief description on how to play chess{enter}')
        cy.get('[data-cy="aiMsg-2"] [data-cy="finalSegment"]', {
          timeout: 60000,
        }).should('contain.text', 'Take a look at what I came up with!');
        const aiDialog = 'div.p-dialog.p-component:has(span:contains("AI Assistant"))';

        cy.get(aiDialog)
            .find('.p-dialog-content')
            .scrollTo('top', { duration: 0 });

        cy.get(aiDialog)
            .find('.p-dialog-content')
            .should(($content) => {
                expect($content[0].scrollTop).to.equal(0);
            });

        cy.snap('ai-gen-new-skill-description', aiDialog);

        cy.get('[data-cy="useGenValueBtn-2"]').click()
        cy.get('[data-cy="saveDialogBtn"]').click()
        cy.get('@saveSkill')
        cy.get('[data-cy="manageSkillLink_HowtoPlayChessSkill"]').click()
        cy.get('[data-cy="generateQuizBtn"]')
        cy.snap('ai-gen-new-quiz-for-skill-button', '[data-cy="selfReportMediaCard"]')
        cy.get('[data-cy="generateQuizBtn"]').click()
        cy.get('[data-cy="instructionsInput"]').type('Quiz chess{enter}')
        cy.wait(15000)
        cy.snap('ai-gen-new-quiz-for-skill', 'div.p-dialog.p-component:has(span:contains("AI Assistant"))')
        cy.realPress('Escape');
        cy.request('DELETE', '/admin/projects/movies/subjects/Action/skills/HowtoPlayChessSkill', {});
    })

    it('Gen Self Report page', () => {
        cy.viewport(1450, 1200);

        cy.visit('/administrator/projects/movies/badges')

        cy.clickNav('Self Report');
        cy.get('[data-cy="skillsReportApprovalTable"] [data-p-index="1"]')

        cy.snap('page-project-self_report', '#mainContent1 [data-cy="nav"]');
    });

    it('Skill Tags from subject page', () => {
        cy.viewport(1400, 1200);
        cy.visit('/administrator/projects/movies/subjects/Action')

        for (let i = 0; i < 3; i++) {
            cy.get(`[data-cy="skillsTable"] [data-p-index="${i}"] [data-pc-name="pcrowcheckbox"]`).click()
        }
        cy.get('[data-cy="skillActionsBtn"]').click();
        cy.get('[data-cy="skillsActionsMenu"] [aria-label="Add Tag"]').click()

        cy.viewport(1450, 550);
        const tagName = 'Two Thumbs Up!'
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.wait(1000)
        cy.get('[data-pc-section="tablist"] [data-pc-name="tab"]').contains('Create New Tag').click()
        cy.get('[data-cy="tagValue"]').clear().type(tagName)
        cy.snap('create-new-tag-from-subject-page', '.p-dialog')
        cy.get('[data-cy="saveDialogBtn"]').click()

        cy.viewport(1400, 1200);

        for (let i = 0; i < 3; i++) {
            cy.get(`[data-cy="skillsTable"] [data-p-index="${i}"] [data-pc-name="pcrowcheckbox"]`).click()
        }
        cy.get('[data-cy="skillActionsBtn"]').click();
        cy.get('[data-cy="skillsActionsMenu"] [aria-label="Add Tag"]')

        cy.snap('skill-tags-on-subject-page')

        cy.viewport(1400, 450);
        cy.visit('/administrator/projects/movies/subjects/Action')

        for (let i = 0; i < 3; i++) {
            cy.get(`[data-cy="skillsTable"] [data-p-index="${i}"] [data-pc-name="pcrowcheckbox"]`).click()
        }
        cy.get('[data-cy="skillActionsBtn"]').click();
        cy.get('[data-cy="skillsActionsMenu"] [aria-label="Add Tag"]').click();
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.wait(1000)
        cy.get('[data-cy="existingTag"]').click();
        cy.snap('existing-tag-dropdown', '.p-dialog')
        cy.get('[data-cy="closeDialogBtn"]').click()

        cy.get('[data-cy="skillActionsBtn"]').click();
        cy.get('[data-cy="skillsActionsMenu"] [aria-label="Remove Tag"]').click()
        cy.get('[data-cy="existingTag"]').click();
        cy.get('[data-pc-section="list"]').contains(tagName).click()
        cy.get('[data-cy="saveDialogBtn"]').click()
    });

    it('Gen Learning Path', () => {
        const addRoute = '[data-cy="addPrerequisiteToLearningPath"]';
        const totalRows = '[data-cy="skillsBTableTotalRows"]';
        // The demo data already shares a skill from Shows to Movies. Add the reverse share to populate both tables.
        cy.request('/admin/projects/movies/isSkillShared?skillId=TheAvengers&destinationProjectId=shows').then(({ body }) => {
            if (!body.data) {
                cy.request('POST', '/admin/projects/movies/skills/TheAvengers/shared/projects/shows');
            }
        });
        cy.visit('/administrator/projects/movies/learning-path')
        cy.viewport(displayWidth, 1400);
        cy.get('[data-cy="graphLegend"]')
        cy.get(`[data-cy="learningPathTable"] ${totalRows}`).should('be.visible');
        cy.get(`[data-cy="shareSkillsWithOtherProjectsCard"] ${totalRows}`).should('be.visible');
        cy.get(`[data-cy="skillsSharedWithMeCard"] ${totalRows}`).should('be.visible');
        cy.snap('page-project-learning-path');
        cy.snapWithRoundedWidth('component-manage-learning-path', addRoute);

        cy.snap('page-project-learning-path-orientation', '.p-togglebutton')
        cy.snap('page-project-learning-path-fullscreen', '[data-cy="learningPath-fullScreenButton"]')
        cy.snap('page-project-learning-path-menu', '[data-cy="learningPathSettingsMenu"]')

        cy.get('[data-cy="learningPathSettingsMenu"]').click()
        cy.snap('page-project-learning-path-settings', '.p-popover')

        cy.get('[data-cy="learningPathSettingsMenu"]').click();
        cy.viewport(displayWidth, 700);
        // Leave room above From so the open dropdown doesn't cover the checkbox below it.
        cy.get(addRoute).scrollIntoView({ offset: { top: -400, left: 0 } });
        cy.get('[data-cy="includeShared"]').click({ scrollBehavior: false });
        // Keep a match in each group without scrolling the dropdown (Insurgent and Marvel's Agents of S.H.I.E.L.D.).
        cy.get('[data-cy="learningPathFromSkillSelector"] input').type('gent', { scrollBehavior: false });
        cy.contains('[data-pc-section="optiongroup"]', 'This Project').should('be.visible');
        cy.contains('[data-pc-section="optiongroup"]', 'Shared Skills').should('be.visible');
        cy.get('[data-cy="skillsSelectionItem-shows-MarvelsAgentsofSHIELD"]').should('be.visible')
            .closest('[data-pc-section="overlay"]').then(($overlay) => {
                cy.get(addRoute).then(($card) => {
                    const card = $card[0].getBoundingClientRect();
                    const overlay = $overlay[0].getBoundingClientRect();
                    const top = Math.floor(Math.min(card.top, overlay.top));
                    const bottom = Math.ceil(Math.max(card.bottom, overlay.bottom));
                    // The dropdown extends outside the card, so capture both together from the viewport.
                    cy.snap('component-shared-learning-path-prerequisite', null, {
                        capture: 'viewport',
                        clip: {
                            x: Math.floor(card.left),
                            y: top - 8,
                            width: Math.floor(card.width),
                            height: bottom - top + 16,
                        },
                    });
                });
            });
    })

    it('user performed skills', () => {
        cy.visit('/administrator/projects/movies/users/bill@email.org/skillEvents')
        cy.get('[data-cy="performedSkillsTable"] [data-cy="addSkillFilter"]').should('have.length', 10)
        cy.get('[data-cy="skillsBTableTotalRows"]')
        cy.snap('page-user-performed-skills');
    })

    it('Gen Project pages - levels', () => {
        cy.viewport(1450, 800);

        cy.visit('/administrator/projects/movies/levels')
        cy.get('[data-cy="editLevelButton"]').should('have.length', 5);
        cy.snap('page-project-levels');
    })

    it('Gen Project pages - skill metrics', () => {
        // cy.viewport(1400, 1200);
        cy.visit('/administrator/projects/movies/metrics/skills')
        cy.get('[data-cy="skillsNavigator-table"]');
        cy.snap('page-project-metrics-skills');
    })

    it('Gen Project pages - subjects metrics', () => {
        // cy.viewport(1400, 1200);
        cy.visit('/administrator/projects/movies/metrics/subjects')

        cy.contains('Number of users for each level for each subject');
        cy.contains('Number of users for each level over time')
        cy.selectItem('[data-cy=subjectNumUsersPerLevelOverTime-subjectSelector]', 'Action');
        cy.get('[data-cy="subjectNumUsersPerLevelOverTime"]').contains('Generate').click();
        cy.wait(2222);
        cy.snap('page-project-metrics-subjects');
    })

    it('Gen Project pages - achievements metrics', () => {
        // cy.viewport(1400, 1200);
        cy.visit('/administrator/projects/movies/metrics/achievements')
        cy.contains('Overall Levels');
        cy.get('[data-cy="achievementsNavigator-table"]')
        cy.snap('page-project-metrics-achievements');
    })

    it('Issues Page', () => {
        cy.visit('/administrator/projects/movies/issues')
        cy.get('[data-cy="projectErrorsTable"]');
        cy.snap('page-project-issues');
    })

    it('Settings Page', () => {
        cy.visit('/administrator/projects/movies/settings')
        cy.contains('Discoverable');
        cy.snap('page-project-settings');
        cy.snap('component-project-settings', '#mainContent2');
    })

    it('Email notification pages', () => {
        // going to expect email server is already configured

        // project admins page
        cy.visit('/administrator/contactAdmins');
        cy.contains('Email Content');
        cy.snap('page-contact_proj_admins');

        // notify proj users page
        cy.visit('/administrator/projects/movies/contact-users');
        cy.contains('Email Content');
        cy.snap('page-project-notify_users');
    });

    it('Gen Subject pages', () => {
        // skills page
        cy.visit('/administrator/projects/movies/subjects/Action');
        cy.get('[data-cy="editSkillButton_EdgeofTomorrow"]');
        cy.snap('page-skills');

        cy.get('[data-cy="btn_edit-subject"]').click();
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.get('[aria-label="icon selector"]').click();
        cy.contains('address-book');
        cy.snap('modal-edit-subjectIcon', '.p-dialog')
    })

    it('Gen Top Skill pages', () => {
        // // skills page
        cy.visit('/administrator/projects/movies/metrics/skills');
        cy.get('[data-pc-section="columntitle"]').contains('# Users Achieved').click()
        cy.get('[data-pc-section="columntitle"]').contains('# Users Achieved').click()
        cy.get('[data-cy="skillsNavigator-filters"] [data-cy="topSkillFilterButton"]').click();
        cy.get('[data-cy="skillsNavigator-filterBtn"]').click();
        cy.get('[data-cy="skillsNavigator-table"] a').eq(1).should('have.attr', 'href').and('include', 'skills')
            .then((href) => {
                cy.visit('/administrator');
                cy.wait(2000);
                cy.visit(href)
                cy.wait(2000);
                cy.contains('Achievements over time');
                cy.snap('page-topSkill-metrics');
            })
    })

    it('Gen Modals - edit skill', () => {
        cy.viewport(1200, 1150); // some modals require a lot more vertical real estate
        cy.visit('/administrator/projects/movies/subjects/Action/')

        // edit skill modal
        cy.get('[data-cy="editSkillButton_EdgeofTomorrow"]').click();
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.get('[data-cy="skillName"]').should('have.value', 'Edge of Tomorrow');

        cy.snap('modal-edit-skill', '.p-dialog');
    });

    it('Gen Settings pages', () => {

        // subjects page
        cy.visit('/settings/');
        cy.contains('First Name');
        cy.get('[data-cy="settings-button"]').click();
        cy.snap('component-settings-menu', '[data-pc-name="menu"]');

        cy.clickNav('Preferences');
        cy.contains('Rank and Leaderboard Opt-Out');
        cy.snap('page-settings-preference');

        cy.clickNav('Security');
        cy.contains('Root Users Management');
        cy.snap('page-settings-security');

        cy.clickNav('Email');
        cy.contains('Authentication Disabled');
        cy.snap('page-settings-email');

        cy.clickNav('System');
        cy.contains('Token Expiration');
        cy.snap('page-settings-system');
    });

    it('Get Custom Header/Footer components', () => {
        cy.visit('/settings/system');

        cy.get('[data-cy="customHeader"]').clear().type('<div style="font-size:3rem;"><i class="fas fa-air-freshener"></i> Custom Footer</div>')
        cy.get('[data-cy="customFooter"]').clear().type('<div style="font-size:2rem;"><i class="fas fa-bath"></i> Custom Footer</div>')
        cy.get('[data-cy="saveSystemSettings"]').click();

        cy.snap('page-custom-headerAndFooter');

        // remove after snapshot is taken
        cy.get('[data-cy="customHeader"]').clear()
        cy.get('[data-cy="customFooter"]').clear()
        cy.get('[data-cy="saveSystemSettings"]').click();
    });

    it('Gen Inception page', () => {
        cy.visit('/administrator/skills/Inception');
        cy.contains('Dashboard Skills');
        cy.wait(4000);
        cy.snap('page-inception');
    });

    it('Gen Skills Groups', () => {
        cy.visit('/administrator/projects/movies/subjects/Family/')
        cy.get('[data-cy="skillsTable-skillFilter"]').type('Harry')
        cy.get(`[data-cy="skillsTable"] [data-p-index="0"] [data-pc-section="rowtogglebutton"]`).click()
        cy.contains('Harry Potter and the Half-Blood Prince');
        cy.snap('page-skills-group')
    })

    it('Gen Video Settings page', () => {
        cy.visit('/administrator/projects/movies/subjects/Action/skills/WonderWoman/config-video')
        cy.get('[data-cy="videoFileInputDropTarget"]')
        cy.snap('page-video-config', '#mainContent2')
    })

    it('Slides Settings page', () => {
        cy.visit('/administrator/projects/movies/subjects/Action/skills/WonderWoman/config-slides')
        cy.get('[data-cy="saveSlidesSettingsBtn"]').should('be.disabled')
        cy.snap('component-slides-config-empty', '#mainContent2')

        cy.visit('/administrator/projects/movies/subjects/Action/skills/Avatar/config-slides')
        cy.wait(2000)
        cy.get('#pdfCanvasId').should('be.visible')
        cy.get('[data-cy="prevSlideBtn"]').should('be.disabled')
        cy.get('[data-cy="nextSlideBtn"]').should('be.enabled')
        cy.get('[data-cy="currentSlideMsg"]')
            .should('have.text', 'Slide 1 of 5');

        cy.get('[data-cy="nextSlideBtn"]')
            .should('be.visible')
            .and('be.enabled')
            .realClick();

        cy.get('[data-cy="currentSlideMsg"]', { timeout: 15000 })
            .should('have.text', 'Slide 2 of 5');

        cy.get('[data-cy="prevSlideBtn"]').should('be.enabled');
        cy.get('[data-cy="nextSlideBtn"]').should('be.enabled')
        cy.get('[data-cy="currentSlideMsg"]').should('have.text', 'Slide 2 of 5')
        cy.get('#movies-AvatarContainer').contains('This is a first slide')
        cy.snap('component-slides-config-with-slides', '#mainContent2')

    })

    it('Gen Expiration Settings page', () => {
        cy.intercept('/public/isFeatureSupported?feature=emailservice', 'true');
        cy.visit('/administrator/projects/movies/subjects/Action/skills/TheMatrix/config-expiration')
        cy.snap('page-expiration-config', '[data-cy="nav"]')
    })

    it('Badge Bonus Award Config', () => {
        // cy.viewport(1800, 1200); // some modals require a lot more vertical real estate
        cy.visit('/administrator/projects/movies/badges')
        cy.get('[data-cy="btn_Badges"]').click()
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        cy.get('[data-cy="timeLimitCheckbox"]').click()
        cy.snap('modal-new-badge-component-bonus-award', '[data-cy="bonusAwardCard"]')
    })

    it('New Skill Group Modal', () => {
        cy.visit('/administrator/projects/movies/subjects/Family/')
        cy.get('[data-cy="newGroupButton"]').click();
        cy.contains('New Skills Group');

        cy.snap('modal-new-group', '.p-dialog');
    })

    it('Skill Catalog', () => {
        cy.visit('/administrator/projects/movies/subjects/Family/');
        // cy.get('[data-cy="selectAllSkillsBtn"]').click();
        for (let i = 0; i < 5; i++) {
            cy.get(`[data-cy="skillsTable"] [data-p-index="${i}"] [data-pc-name="pcrowcheckbox"]`).click()
        }
        cy.get('[data-cy="skillActionsBtn"]').click();
        cy.get('[data-cy="skillsActionsMenu"] [aria-label="Export To Catalog"]').click()
        cy.get('.p-dialog').should('be.visible');

        cy.snap('page-export-to-catalog', null, {
            capture: 'viewport',
        });

        cy.visit('/administrator/projects/movies/skills-catalog');
        cy.contains('Exported to Catalog')
        cy.snap('page-skills-exported-to-catalog');

        cy.intercept('POST', '/admin/projects/shows/subjects/ImportedSkillsSubject').as('saveSubject')
        cy.visit('/administrator/projects/shows');
        cy.get('[data-cy="btn_Subjects"]').click();
        cy.get('[data-cy="subjectName"]').clear().type('Imported Skills');
        cy.get('[data-cy="saveDialogBtn"]').click();
        cy.wait('@saveSubject')

        cy.visit('/administrator/projects/shows/subjects/ImportedSkillsSubject');
        cy.get('[data-cy="importFromCatalogBtn"]').click({force:true});
        cy.get('[data-cy="importSkillsFromCatalogTable"] [type="checkbox"]').first().click({ force: true });
        cy.get('[data-cy="importSkillsFromCatalogTable"] [type="checkbox"]').eq(2).click({ force: true });

        cy.snap('modal-import_catalog_skills', '.p-dialog');

        cy.get('[data-cy="importBtn"]').click();
        cy.snap('component-table_with_disabled_skills', '[data-cy="skillsTable"]');
        cy.snap('component-catalog_finalize_alert', '[data-cy="importFinalizeAlert"]');
        // edit button
        cy.get('[data-cy="skillsTable"] tr:nth-child(1) [title="Edit Skill"]').click();
        cy.snap('modal-edit_imported_skill', '.p-dialog');
    })

    it('edit button', () => {
        cy.visit('/administrator/projects/movies');
        cy.snap('component-edit_skill_button', '[data-cy="subjectCard-Action"] [data-pc-name="buttongroup"] [title="Edit Subject"]', {disableTimersAndAnimations: true});
    })

    it('Share Project Example', () => {
        cy.visit('/administrator/projects/movies')
        cy.get('[data-cy="manageBtn_Action"]')
        cy.get('[data-cy="pageHeaderStat_Project Catalog"]').contains('Discoverable')
        cy.snap('page-partial-share-proj', null, {clip: { x: 0, y: 0, width: 750, height: 400 } });
    })

    it('Share Project Modal', () => {
        cy.visit('/administrator/projects/movies')
        cy.get('[data-cy="manageBtn_Action"]')
        cy.get('[data-cy="pageHeaderStat_Project Catalog"]').contains('Discoverable')
        cy.get('[data-cy="shareProjBtn"]').realClick()
        cy.get('[data-cy="projShareUrl"]')
        cy.snap('modal-share_proj', '.p-dialog');
    })

    Cypress.Commands.add('clickToolbarButton', (buttonName) => {
        cy.get(`button.${buttonName}`).click({force: true})
    });
    Cypress.Commands.add('addHeading', (headingLevel, headingText) => {
        cy.clickToolbarButton('heading')
        cy.get(`ul > li[data-level=${headingLevel}]`).click({force: true})
        cy.focused().type(headingText);
    });
    Cypress.Commands.add('selectParagraphText', () => {
        cy.clickToolbarButton('heading')
        cy.get('ul > li[data-type=Paragraph]').click({force: true})
    });
    Cypress.Commands.add('addBold', (text) => {
        cy.clickToolbarButton('bold')
        cy.focused().type(text);
    });

    it('Gen Rich Text Editor', () => {

        // email should be enabled already
        cy.visit('/administrator/');

        cy.intercept('GET', '/app/userInfo/hasRole/ROLE_SUPER_DUPER_USER')
          .as('isRoot');
        cy.intercept('POST', '/root/users/contactAllProjectAdmins', {
            statusCode: 200,
            body: {
                success: true
            }
        });
        cy.get('[data-cy="nav-Contact Admins"]')
          .click();
        cy.wait('@isRoot');
        const markdownInput = '[data-cy=markdownEditorInput]';

        cy.get(markdownInput).clear()
        cy.addHeading(1, 'Title1\n')
        cy.addHeading(2, 'Title2\n')
        cy.addHeading(3, 'Title3\n')
        cy.addHeading(4, 'Title4\n')
        cy.addHeading(5, 'Title5\n')
        cy.addHeading(6, 'Title6')

        cy.snap('rich-text-editor-1', markdownInput);
        cy.get(markdownInput).clear()

        cy.selectParagraphText()
        cy.focused().type('regular paragraph text\n\n');

        cy.focused().type('bold: ');
        cy.clickToolbarButton('bold')
        cy.focused().type('bolded\n\n');

        cy.focused().type('strikethrough: ');
        cy.clickToolbarButton('strike')
        cy.focused().type('struck\n');

        cy.clickToolbarButton('hrline')
        cy.focused().type('{downArrow}Separator\n');

        cy.snap('rich-text-editor-2', markdownInput);
        cy.get(markdownInput).clear()

        cy.focused().type('bulleted list and ordered list: \n');
        cy.clickToolbarButton('bullet-list')
        cy.focused().type('Item 1\nItem 1-A')
        cy.clickToolbarButton('indent')
        cy.focused().type('\nItem 1-B\nItem 2');
        cy.clickToolbarButton('outdent')
        cy.focused().type('\n\n')

        cy.clickToolbarButton('ordered-list')
        cy.focused().type('Item 1\nItem 1-A')
        cy.clickToolbarButton('indent')
        cy.focused().type('\nItem 1-B\nItem 2');
        cy.clickToolbarButton('outdent')
        // cy.focused().type('\n\n')
        cy.snap('rich-text-editor-3', markdownInput);
        cy.get(markdownInput).clear()

        cy.clickToolbarButton('image')
        cy.get('div.toastui-editor-popup.toastui-editor-popup-add-image').contains('URL').click()
        cy.get('#toastuiImageUrlInput').type('https://github.com/NationalSecurityAgency/skills-service/raw/master/skilltree_logo.png')
        cy.get('.toastui-editor-ok-button').click()
        cy.focused().type('\n\n')
        cy.clickToolbarButton('link')
        cy.get('#toastuiLinkUrlInput').type('https://skilltreeplatform.dev/')
        cy.get('#toastuiLinkTextInput').type('SkillTree Documentation Link')
        cy.get('.toastui-editor-ok-button').click()
        cy.snap('rich-text-editor-4', markdownInput);
        cy.get(markdownInput).clear()

        cy.focused().type('This is some ');
        cy.clickToolbarButton('code')
        cy.focused().type('inline code');
        cy.clickToolbarButton('code')
        cy.focused().type('surrounded by normal text\n\n');

        cy.focused().type('\n{upArrow}Some text followed by a code block\n');
        cy.clickToolbarButton('codeblock')
        cy.focused().type('\n' +
          'const validateMarkdown = (markdown, snapshotName) => {\n' +
          '}\n');
        cy.clickToolbarButton('codeblock')

        cy.snap('rich-text-editor-5', markdownInput);

        cy.get(markdownInput).clear()
        cy.focused().type('Table:')
        // Click the table button in the toolbar
        cy.clickToolbarButton('table')

        // Target the table selection container
        cy.get('.toastui-editor-popup-body .toastui-editor-table')
          .within(() => {
            cy.get('.toastui-editor-table-row').eq(1)
              .find('.toastui-editor-table-cell').eq(2)
              .click();
          });

        // Target the inserted table cells inside the editor
        cy.get('.toastui-editor-contents table').within(() => {
          cy.get('thead tr').eq(0)
            .find('th').eq(0)
            .as('targetHeaderCell'); // Save cell as alias
        });
        cy.get('.toastui-editor-contents table').within(() => {
        cy.get('tbody tr').eq(0)
          .find('td').eq(0)
          .as('targetBodyCell'); // Save cell as alias
        });

        // Click the cells to focus and type text
        cy.get('@targetHeaderCell')
          .click()
          .type('First Name{rightArrow}Last Name{rightArrow}Address')
        cy.get('@targetBodyCell')
          .click()
          .type('Jane{rightArrow}Doe{rightArrow}123 Main St')

        cy.snap('rich-text-editor-6', markdownInput);
    })

    it('access page', () => {
        cy.visit('/administrator/projects/movies/access')

        cy.get('[data-cy="existingUserInput"]').type('bob1');
        cy.wait(500);
        cy.get('#existingUserInput_0').contains('bob1').click();
        cy.get('[data-cy="userRoleSelector"]').click()
        cy.get('[data-pc-section="overlay"] [aria-label="Administrator"]').click();
        cy.get('[data-cy="addUserBtn"]').click();

        cy.get('[data-cy="userCell_bob1@email.org"]')
        cy.snap('page-project-access');

        cy.get('[data-cy="controlsCell_bob1@email.org"] [data-cy="removeUserBtn"]').click();
        cy.get('[data-pc-name="pcclosebutton"]').should('have.focus')
        cy.get('[data-cy="removalSafetyCheckMsg"]').contains('This will remove bob1@email.org from having admin privileges.')
        cy.get('[data-cy="currentValidationText"]').type('Delete Me')
        cy.get('[data-cy="saveDialogBtn"]').click()
        cy.get('[data-cy="controlsCell_bob1@email.org"]').should('not.exist')
    })

    Cypress.Commands.add('addApprover', (text) => {
        cy.intercept({ method: 'POST', path: '/app/users/suggest*', }).as('suggest');
        cy.visit('/administrator/projects/movies/access')
        cy.get('[data-cy="existingUserInput"]')
            .type('bob1');
        cy.wait('@suggest');
        cy.wait(500);
        cy.get('#existingUserInput_0').contains('bob1').click();
        cy.get('[data-cy="userRoleSelector"]').click()
        cy.get('[data-pc-section="overlay"] [aria-label="Approver"]').click();
        cy.get('[data-cy="addUserBtn"]').click();
        cy.get('[data-cy="userCell_bob1@email.org"]')

        cy.wait(3000)
    });

    Cypress.Commands.add('removeApprover', (text) => {
        cy.wait(3000)
        cy.visit('/administrator/projects/movies/access')
        cy.get('[data-cy="controlsCell_bob1@email.org"] [data-cy="removeUserBtn"]').click();
        cy.get('[data-pc-name="pcclosebutton"]').should('have.focus')
        cy.get('[data-cy="currentValidationText"]').type('Delete Me')
        cy.get('[data-cy="saveDialogBtn"]').click()
        cy.get('[data-cy="controlsCell_bob1@email.org"]').should('not.exist')
    });

    it('self-report split workload conf - fallback', () => {
        cy.addApprover()
        cy.visit('/administrator/projects/movies/self-report/configure')

        const user1 = 'bob1@email.org'
        // assign single fallback amd snap
        cy.get(`[data-cy="workloadCell_${user1}"] [data-cy="fallbackSwitch"]`).click({force: true})
        cy.snap('component-conf-approval-workload-fallback', '#mainContent2')

        cy.get(`[data-cy="workloadCell_${user1}"] [data-cy="fallbackSwitch"]`).click({force: true})

        cy.removeApprover()
    })

    it('Create self report skills', () => {
        cy.viewport(1400, 1200);

        cy.visit('/administrator/projects/movies/subjects/Action/')
        cy.get('[data-cy="newSkillButton"]').click()
        cy.get('[data-pc-name="pcmaximizebutton"]').click()
        // discard the form reload warning if present
        cy.get('body').then(($body) => {
            const $button = $body.find('[data-cy="discardContentButton"]')
                .filter(':visible');

            if ($button.length) {
                cy.wrap($button.first()).click();
            }
        });
        cy.wait(1000)
        cy.get('[data-cy="skillName"]').type('Test Skill')
        cy.get('[data-cy="selfReportEnableCheckbox"]').click();


        cy.snap('modal-new-skill_self-report-checked', '.p-dialog')
    });

    it('self-report split workload conf - skills', () => {
        cy.addApprover()
        cy.visit('/administrator/projects/movies/self-report/configure')

        const user2 = 'bill@email.org'
        cy.get(`[data-cy="workloadCell_${user2}"] [data-cy="editApprovalBtn"]`).click()

        cy.get(`[data-cy="expandedChild_${user2}"] [data-cy="subjectSelector"]`).click()
        cy.get('[data-pc-section="overlay"] [data-pc-name="pcfilter"]').type('Co');
        cy.get(`[data-cy="subjSelector-name"]`).contains('Comedy').click()
        cy.get(`[data-cy="expandedChild_${user2}"] [data-cy="addSkillConfBtn"]`).should('be.enabled')
        cy.get(`[data-cy="expandedChild_${user2}"] [data-cy="addSkillConfBtn"]`).click()
        cy.get('[data-cy="skillApprovalSkillConfTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', 3)
        cy.get('[data-cy="skillApprovalSkillConfTable"] [data-p-index="0"]').should('be.visible')

        cy.snap('component-conf-approval-workload-skills')

        cy.get(`[data-cy="workloadCell_${user2}"] [data-cy="editApprovalBtn"]`).click()
        cy.snap('component-conf-approval-workload-withSkillsAdded', '#mainContent2')

        cy.removeApprover()

    })

    it('page - skill tags', () => {
      cy.visit('/administrator/projects/movies/skill-tags/');
      cy.visit('/administrator/projects/movies/skill-tags/');
      cy.wait(1000)
      cy.snap('page-skill-tags')

      cy.visit('/administrator/projects/movies/skill-tags/harrypottercollection');
      cy.wait(1000)
      cy.snap('page-skill-tag')

      cy.visit('/administrator/projects/movies/skill-tags/harrypottercollection/users');
      cy.wait(1000)
      cy.snap('page-skill-tag-users')
    })

    it('page - admin groups', () => {
        cy.visit('/administrator/adminGroups/FancyGroup')
        cy.get('[data-cy="roleManagerTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '3')
        cy.snap('page-admin-groups')

        cy.visit('/administrator/adminGroups/FancyGroup/group-projects')
        cy.get('[data-cy="adminGroupProjectsTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '2')
        cy.snap('page-admin-groups-projects')

        cy.visit('/administrator/adminGroups/FancyGroup/group-quizzes')
        cy.get('[data-cy="adminGroupQuizzesTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '3')
        cy.snap('page-admin-groups-quizzes')

        cy.visit('/administrator/adminGroups/FancyGroup/group-global-badges')
        cy.get('[data-cy="adminGroupGlobalBadgesTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '1')
        cy.snap('page-admin-groups-global-badges')
    })

    it('page - global badges', () => {
        cy.visit('/administrator/globalBadges/MoviesandShowsExpertBadge')
        cy.get('[data-cy="noContent"]').contains('No Skills Added Yet');
        cy.selectSkill('[data-cy="skillsSelector"]', 'FindingNemo', 'nemo', 'movies');
        cy.selectSkill('[data-cy="skillsSelector"]', 'UnbreakableKimmySchmidt', 'kimmy', 'shows');
        cy.snap('page-global-badge-skills')

        cy.visit('/administrator/globalBadges/MoviesandShowsExpertBadge/levels')
        cy.get('[data-cy="simpleLevelsTable"] [data-cy="skillsBTableTotalRows"]').should('have.text', '2')
        cy.snap('page-global-badge-levels')

        cy.visit('/administrator/globalBadges/MoviesandShowsExpertBadge/access')
        cy.get('[data-cy="existingUserInput"]').type('bob1');
        cy.wait(500);
        cy.get('#existingUserInput_0').contains('bob1').click();
        cy.get('[data-cy="addUserBtn"]').click();

        cy.get('[data-cy="userCell_bob1@email.org"]')
        cy.snap('page-global-badge-access')
    })

    it('page - global badges users', () => {
        cy.intercept('/admin/badges/MoviesandShowsExpertBadge/users**').as('getUsers')
        cy.visit('/administrator/globalBadges/MoviesandShowsExpertBadge/users')
        cy.wait('@getUsers')
        cy.get('[data-cy="users-skillIdFilter"]').type('uid{enter}')
        cy.wait('@getUsers')
        cy.get('[data-cy="usersTable"]').contains('Levels')
        cy.get('[data-cy="usersTable"] [data-pc-name="pcrowperpagedropdown"]')
            .click().get('[data-pc-section="option"]').contains('5').click();
        cy.snap('page-global-badge-users')
    })

    it('Notifications', () => {
        cy.viewport(1000, 900);
        cy.visit('/administrator/');
        cy.get('[data-cy="notifBtn"]')

        cy.snap('component-notifications-btn', null, {clip: { x: 800, y: 0, width: 200, height: 100 }});

        cy.viewport(1400, 900);
        cy.get('[data-cy="notifBtn"]').click()
        cy.get('[data-cy="notifPanel"] [data-cy="notif-0"]')
        cy.snap('component-notifications-dropdown', null, {clip: { x: 600, y: 0, width: 700, height: 350 }});
    });


    it('user overall progress', () => {
        cy.intercept('/app/progress-metrics**').as('progressMetrics')
        cy.visit('/administrator/users-progress');
        cy.wait('@progressMetrics')

        cy.get('[data-pc-name="headercell"] [data-pc-section="columntitle"]').contains('User')
        cy.snap('page-users-overall-progress')

        cy.get('[data-cy="confQuizExclusionBtn"]').click()
        cy.get('[data-cy="confIncludedMetricsDialog"] [data-pc-section="sourcelistcontainer"] [data-pc-section="option"][aria-posinset="1"]').click()
        cy.get('[data-cy="confIncludedMetricsDialog"] [data-pc-name="pcmovetotargetbutton"]').click()
        cy.snap('component-configure-quiz-metrics-inclusions', '[data-pc-name="dialog"]')
    });

    it('global quiz runs', () => {
        cy.intercept('/app/quiz-runs**').as('quizRuns')
        cy.visit('/administrator/quiz-runs');
        cy.wait('@quizRuns')
        cy.get('[data-cy="quizRunsHistoryTable"] [data-cy="skillsBTableTotalRows"]')

        cy.snap('page-global-quiz-runs')
    });

    it('global metrics page', () => {
        cy.intercept('/app/overall-metrics/overallDistinctUsersOverTimeMetricsBuilder**').as('overallDistinctUsersOverTime');
        cy.visit('/administrator/overall-metrics');
        cy.wait('@overallDistinctUsersOverTime');

        cy.get('[data-cy="overallMetricsProjectsCard"]').should('be.visible');

        cy.snap('page-global-metrics')
    });
})
