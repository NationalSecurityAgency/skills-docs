# Production Installation

SkillTree encourages a high-availability and horizontally scalable production installation. 
To achieve both of these goals, multiple instances of skills-service must be installed on different nodes/instances. 
Each skills-service node will have the same configuration and is designed to scale-up or scale down horizontally. 
You can add or remove instances any time. 

<Content path="/dashboard/install-guide/common/install-tip.md"/>

There are two installation modes: 

- [Password Auth Mode](/dashboard/install-guide/prodInstall.html#password-auth-mode-install): Accounts created and managed by SkillTree and/or delegated to OAuth2 authentication provider (ex. GitHub, Google, etc..)  
- [PKI Auth Mode](/dashboard/install-guide/prodInstall.html#pki-auth-mode-install): PKI Mode is for intranets where organizations utilize PKI with 2-way SSL certificates to implement authentication and authorization. User's browser must be setup with a personal PKI certificate and that certificate must be issued by a Certificate Authority trusted in the dashboard application's truststore.

:::tip
Definitely use Password Auth Mode if you are not sure which mode is applicable to you.
:::

## Password Auth Mode Install

<Content path="/dashboard/install-guide/common/install-type-intro.md"/> 

![Production Installation for Pass Auth Mode](./diagrams/ProdInstall-Pass.jpg) 

<Content path="/dashboard/install-guide/common/services-explanations.md"/>
**4: Spring Session for HTTP Session Management:** Required for a clustered skills-service deployment to persist HttpSession
   - SkillTree uses <external-url label="Spring Session" url="https://docs.spring.io/spring-boot/docs/2.7.0/reference/htmlsingle/#web.spring-session"/> for managing a user’s session information in a clustered environment without being tied to an application container-specific solution.        
:::tip
SkillTree recommends using JDBC to store the HTTP session in a clustered environment due to its simplicity, and since a shared PostgreSQL instance is already required there is no need to run a separate product. 
For example, adding the following two properties is all that is required to utilize the existing SkillTree PostgreSQL database for session management:
```properties
spring.session.store-type=jdbc
spring.session.jdbc.initialize-schema=always
```
:::

**5: Shared keystore for JSON Web Token (JWT) Generation:** Required for a clustered skills-service deployment for JWT generation.  If running your SkillTree server in [https SSL](/dashboard/install-guide/config.html#https-ssl-pass-auth-mode-only) mode, you can use the same keystore file for JWT by adding the following property:
```properties
security.oauth2.jwt.useKeystore=true
```
### Auth Mode skills-service Configuration

<Content path="/dashboard/install-guide/common/prod-install-basic-config.md"/>
             

<Content path="/dashboard/install-guide/common/ssl-props.md"/>

<Content path="/dashboard/install-guide/common/prod-install-basic-jvm-props.md"/>

## PKI Auth Mode Install
<Content path="/dashboard/install-guide/common/install-type-intro.md"/>

![Production Installation for Pass PKI Mode](./diagrams/ProdInstall-Pki.jpg)

<Content path="/dashboard/install-guide/common/services-explanations.md"/>
**4: User Info Service** - Provides user information based on PKI's Distinguished Name (DN)
   - You are responsible for implementing this service, please visit the [User Info Service](/dashboard/install-guide/installModes.html#user-info-service) section to learn more.
   - Make sure to run it in High Availibility mode 

### PKI Mode skills-service configuration

<Content path="/dashboard/install-guide/common/prod-install-basic-config.md"/>

Enable PKI mode install:
```properties
skills.authorization.authMode=PKI
```

<Content path="/dashboard/install-guide/common/two-way-ssl-props.md"/>

``User Info Service`` client properties:
<Content path="/dashboard/install-guide/common/user-info-service-props-endpoints.md"/>

If ``User Info Service`` utilizes 2-way SSL then add the following client authentication properties (Java System Properties):
<Content path="/dashboard/install-guide/common/user-info-service-props-ssl.md"/>

<Content path="/dashboard/install-guide/common/prod-install-basic-jvm-props.md"/>

## Version 5.1.2 Migration Guide

If your installation has never used OAuth sign-in, upgrade normally. Flyway applies the schema change automatically; no manual account linking or OAuth account recovery is required.

### OAuth and password sign-in after upgrading

Across all supported OAuth providers, SkillTree rejects sign-in that would reuse an account with a stored local password. Conflicting OAuth browser sessions are rejected when next used. Existing passwords and password-authenticated sessions are unchanged.

Azure and Hydra also require a matching OIDC binding to reuse an existing SkillTree account. An OIDC-bound account cannot have a local password. Password-reset requests and token redemption are allowed only for unbound accounts with an existing non-blank local password.

If OAuth and local sign-in may have shared an account before the upgrade, follow the [account recovery procedure](#recover-accounts-previously-shared-by-oauth-and-local-sign-in) before reopening traffic. This applies regardless of the OAuth provider.

### Cutover checklist for OAuth deployments

If you use Azure or Hydra, [verify the accounts you plan to link](#upgrade-action-required-for-azure-and-hydra-sign-in) before starting the cutover.

   1. Before upgrading, block user traffic to every SkillTree instance, including sign-in and requests that use existing sessions. Stop all instances running the old version.
   2. Upgrade every instance to 5.1.2 and confirm that Flyway has applied the schema migration to the SkillTree database.
   3. For any suspected shared account, follow the [account recovery procedure](#recover-accounts-previously-shared-by-oauth-and-local-sign-in). If you use Azure or Hydra, [apply the remaining verified account links](#link-verified-accounts). Include the root administrator who will verify the cutover if they sign in with Azure or Hydra.
   4. While user traffic is still blocked, [clear existing SkillTree browser sessions](#clear-existing-browser-sessions) if they have not already been cleared after the last change to account links or credentials.
   5. Keep public traffic blocked while you run the applicable checks from fresh browser sessions:
      - **Root access:** Have at least one intended root administrator sign in. Confirm that the account has its original SkillTree user ID and can open a root-only page.
      - **OIDC account links:** For each configured Azure or Hydra registration, sign in to a linked account through that registration and confirm that it has its original SkillTree user ID. A local-password sign-in verifies root access only.
   6. Reopen sign-in and user traffic only after all applicable checks pass.

### Upgrade action required for Azure and Hydra sign-in

SkillTree now identifies Azure and Hydra users by the issuer (`iss`) and subject (`sub`) in their validated OpenID Connect ID tokens. Flyway adds the account-binding column and its constraints automatically.

Existing Azure and Hydra accounts do not have a recorded provider identity. To preserve a user's existing SkillTree ID, roles, project access, and history, an administrator must verify ownership and link the account before that user signs in. An unlinked sign-in creates a separate account.

Sign-in with Azure or Hydra requires the `openid` scope. For single-tenant Azure, follow the [Azure OAuth configuration example](/dashboard/install-guide/config.html#oauth-support-pass-auth-mode-only). For Hydra, configure the login provider to assign a stable, non-reassigned `sub` to each user.

Before the cutover, verify ownership against trusted identity-provider and SkillTree account records. A matching email address or display name alone is insufficient. For each account you plan to link, collect the exact, case-sensitive `iss` and `sub` from a validated ID token issued to the same SkillTree client that will be used after the upgrade. Azure's directory object ID (`oid`) is not a substitute for `sub`. Leave accounts with ambiguous ownership unlinked.

### Link verified accounts

For each verified mapping, connect with `psql` to the SkillTree database and use the schema that Flyway migrated. Use `\set` in `psql` to set `legacy_user_id`, `registration_id` (`azure` or `hydra`), `issuer`, and `subject`. Start a transaction with `BEGIN;`. If the verified account has a local password and is being converted to OIDC-only, [remove the password and revoke reset tokens](#remove-a-local-password-and-revoke-reset-tokens) in the same transaction before running the binding update.

```sql
UPDATE users
SET oidc_identity = 'oidc-' || encode(sha256(convert_to(:'issuer' || chr(10) || :'subject', 'UTF8')), 'hex')
    || '-' || :'registration_id'
WHERE user_id = :'legacy_user_id' AND oidc_identity IS NULL AND password IS NULL;
```

Run `COMMIT;` only if the binding update reports `UPDATE 1`. If it updates zero rows, reports a uniqueness error, or otherwise fails, run `ROLLBACK;`, stop, and investigate. Do not overwrite an existing binding or delete an account to make the update succeed.

### Remove a local password and revoke reset tokens

While user traffic is blocked, connect with `psql` to the SkillTree database and use the schema that Flyway migrated. Set `legacy_user_id` to the exact SkillTree user ID of the account you intend to disable for local sign-in. If you are not already in a transaction, run `BEGIN;`. If you have confirmed that the password is already `NULL`, skip the following update and proceed to token revocation in the same transaction. Otherwise, clear the local password:

```sql
UPDATE users
SET password = NULL
WHERE user_id = :'legacy_user_id' AND oidc_identity IS NULL AND password IS NOT NULL;
```

If the password update runs and does not report `UPDATE 1`, roll back and investigate before proceeding.

#### Revoke outstanding password-reset tokens

To revoke reset tokens without removing a local password, set `legacy_user_id` to the verified SkillTree user ID in `psql`, start a transaction in the SkillTree database and schema, and run only the following delete. If you are removing the password, run this delete in the same transaction as the password update.

```sql
DELETE FROM user_token
USING users
WHERE user_token.user_id = users.id
  AND users.user_id = :'legacy_user_id'
  AND user_token.type = 'reset-password';
```

If you are converting the account to Azure or Hydra OIDC-only sign-in, run the [binding update](#link-verified-accounts) before committing. Commit only after every statement succeeds and each update reports `UPDATE 1`. If any statement fails, roll back. Once the password is cleared, self-service password reset cannot be used to set a new one.

### Clear existing browser sessions

  - **Default in-memory sessions:** Restart every SkillTree instance. Users will need to sign in again.
  - **JDBC-backed sessions:** Stop all SkillTree instances. Delete rows from the configured, dedicated SkillTree session table, then restart the instances. Restarting alone does not clear JDBC sessions. Verify the session database and the actual table and schema before running the delete. Use `DELETE FROM public.spring_session;` only if `public.spring_session` is the dedicated SkillTree session table for this deployment.

Clearing SkillTree browser sessions does not revoke identity-provider sessions or API bearer tokens.

### Recover accounts previously shared by OAuth and local sign-in

The upgrade cannot determine who owns a previously shared account. Rejecting a conflicting OAuth sign-in or session leaves the account's existing password, password-authenticated sessions, and role assignments in place. The legitimate OAuth user can lose access while the password holder keeps it. Handle suspected cases while user traffic is blocked, even on deployments that do not use Azure or Hydra.

1. **Identify suspect accounts.** In the SkillTree database, `SELECT user_id FROM users WHERE password IS NOT NULL;` lists accounts with a stored local password without exposing password hashes. If you used GitLab, GitHub, or Google sign-in, review accounts on that list whose SkillTree user IDs end in `-gitlab`, `-github`, or `-google`. Prioritize accounts with root or other administrative access. Compare the IDs with available identity-provider and SkillTree sign-in records and reports from affected users. A suffix is a starting point for review; it does not establish that the account was shared or who owns it. Review other accounts when sign-in records or user reports indicate they may have been shared.
2. **Verify ownership and preserve evidence.** Use trusted identity-provider and SkillTree provisioning records to confirm the intended owner, their approved sign-in method, and the original SkillTree user ID. Record the current role assignments and use available activity history to check for unauthorized changes, including changes the shared account made to other users' roles.
3. **Recover credentials according to the verified owner's sign-in method.**
   - **Verified local owner:** Keep a local password configured. [Revoke outstanding password-reset tokens](#revoke-outstanding-password-reset-tokens), then rotate the password through a verified recovery process. If issuing a new reset token, first confirm that the verified owner controls the reset destination. Clearing the password disables self-service password reset and, for providers other than Azure and Hydra, removes the safeguard that prevented OAuth from reusing the account.
   - **Verified OAuth owner:** Confirm that the trusted provider identity maps to the intended SkillTree account before [removing the local password and revoking reset tokens](#remove-a-local-password-and-revoke-reset-tokens). For Azure or Hydra, apply the verified OIDC binding in the same transaction. If linking fails, roll back and keep the affected account blocked while you investigate.
   - **Unresolved ownership:** Keep the account blocked from sign-in, including at the identity provider where applicable, and leave it unlinked. If you cannot isolate it, keep user traffic blocked.
4. **Invalidate sessions and rotate exposed project credentials.** [Clear SkillTree browser sessions](#clear-existing-browser-sessions), including password-authenticated sessions, and revoke affected identity-provider sessions separately. If the shared account could access project client secrets, rotate each potentially exposed secret with **Reset Client Secret** under [Project → Access](/dashboard/user-guide/projects.html#access) **→ Trusted Client Properties**, then update the integrations that use it. Rotation stops new tokens from being issued with the old secret; it does not invalidate bearer tokens already issued. Revoke affected API bearer tokens through the system that issued them. If a token cannot be revoked, block its use until it expires.
5. **Recover authorized roles.** Use a separate, verified administrator account to compare role assignments with known-good records. Before revoking a root role, confirm that a separate, trusted root administrator can sign in. Remove unauthorized grants and restore only approved roles and memberships. Use **Settings → Security** for root roles and the relevant **Access** or **Members** pages for project, quiz, global badge, and admin group roles. If ownership of the original account remains unclear or it is unsafe to reuse, preserve it for investigation, remove its privileged assignments, and grant only independently verified roles to a separate verified account. Confirm the intended owner can sign in with the approved method and has the expected access before reopening traffic.

<span id="version-5-migration-guide"></span>

## Version 5.0 Migration Guide

skills-service version 5.0 introduces changes to database migrations, skills-client compatibility, and HTTP session storage. Review the requirements below before upgrading and coordinate the service deployment with any client application and configuration updates.

For existing installations, complete the database migrations in version 4.6 before deploying version 5.0. Upgrade integrated applications to skills-client **3.6.5 or later** at the same time, and switch Redis-backed HTTP session storage to JDBC if applicable.

### Database Migration: Liquibase to Flyway

Starting with version 5.0, SkillTree uses Flyway instead of Liquibase to manage database schema migrations. Existing installations must complete the version 4.6 database migrations before upgrading to version 5.0 so that the database has the required Liquibase migration history.

For an existing installation running a version earlier than 4.6:

1. Upgrade skills-service to version 4.6 using the existing SkillTree database.
2. Allow version 4.6 to start successfully and complete its database migrations.
3. Upgrade skills-service to version 5.0 using that same database.

If your installation is already running version 4.6 and its database migrations have completed, you can proceed with the upgrade to version 5.0.

Before Flyway runs its migrations, SkillTree checks the existing Liquibase migration history for the required version 4.6 migration record. If that record is missing, the upgrade is blocked with the following error:

```text
In the 5.0 major release, the Liquibase database migration library was replaced with Flyway. To ensure a proper database schema migration, you must first upgrade to the 4.6 release before upgrading to 5.0
```

If you encounter this error, run version 4.6 against the database and allow its migrations to complete before retrying the version 5.0 upgrade.

New installations without a Liquibase `databasechangelog` table do not require the intermediate upgrade to version 4.6.

### Upgrade Integrated skills-client Applications

Applications that integrate with SkillTree using [skills-client](/skills-client/js.html) must use skills-client version **3.6.5 or later** when skills-service is upgraded to version **5.0**.

Coordinate any required client application upgrades with the skills-service 5.0 deployment so that all integrated applications use a compatible skills-client version at the same time.

### Migrate Redis HttpStore to JDBC

Version 5.0 removes Redis support for HTTP session storage (HttpStore). If your installation stores sessions in Redis, switch to JDBC-backed session storage in the shared SkillTree PostgreSQL database when upgrading skills-service.

Replace `spring.session.store-type=redis` with the following configuration on every skills-service instance:

```properties
spring.session.store-type=jdbc
spring.session.jdbc.initialize-schema=always
```

Remove the Redis session configuration properties, including `spring.data.redis.host`, `spring.data.redis.password`, `spring.data.redis.port`, `spring.session.redis.flush-mode`, and `spring.session.redis.namespace`. Continue using `server.servlet.session.timeout` to configure session duration, if needed.

Existing Redis sessions are not transferred to the JDBC session store, so users will need to sign in again after the switch. See [HttpStore configuration](/dashboard/install-guide/config.html#httpstore) for JDBC session settings.
