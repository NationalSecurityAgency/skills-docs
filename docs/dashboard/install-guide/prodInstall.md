# Production Installation

SkillTree encourages a high-availability and horizontally scalable production installation. 
To achieve both of these goals, multiple instances of skills-service must be installed on different nodes/instances. 
Each skills-service node will have the same configuration and is designed to scale-up or scale down horizontally. 
You can add or remove instances any time. 

<Content path="/dashboard/install-guide/common/install-tip.md"/>

SkillTree supports these authentication modes:

- [Password Auth Mode](/dashboard/install-guide/prodInstall.html#password-auth-mode-install): Accounts created and managed by SkillTree and/or delegated to OAuth2 authentication provider (ex. GitHub, Google, etc..)  
- [PKI Auth Mode](/dashboard/install-guide/prodInstall.html#pki-auth-mode-install): PKI Mode is for intranets where organizations utilize PKI with 2-way SSL certificates to implement authentication and authorization. User's browser must be setup with a personal PKI certificate and that certificate must be issued by a Certificate Authority trusted in the dashboard application's truststore.
- [SAML 2.0](#saml-2-0-account-identifiers): Accounts are authenticated by a SAML identity provider.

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

## SAML 2.0 Account Identifiers

SkillTree uses the SAML assertion's `NameID` as the local account ID. Configure your identity provider to send a persistent identifier that is stable for the lifetime of the identity, unique even when compared case-insensitively, and never reassigned to another person. Use an immutable IdP account identifier rather than a username or email address that can be renamed or reused. The persistent NameID format alone does not guarantee that your IdP will never reassign the value.

Before changing the NameID mapping on an existing deployment, verify the old and new identifiers against trusted IdP records and plan how to preserve the verified accounts' access and training history. A changed NameID is treated as a different SkillTree account. Confirm a root administrator can sign in with the intended identity before reopening access.

Starting in 5.1.3, SkillTree checks current roles on SAML-authenticated requests, including requests made from sessions opened before a role was removed. The non-reassignment requirement still applies to how SkillTree identifies the account.

## Version 5.1.3 Migration Guide

SkillTree 5.1.3 binds every OAuth sign-in to a stable identity from the provider. An existing Azure or Hydra binding from 5.1.2 continues to work. To keep the original SkillTree user ID, roles, project access, and training history for an unbound OAuth account, verify and link it **before the user first signs in to 5.1.3**. A sign-in with an unlinked identity creates a separate account.

OAuth users must sign in again after the upgrade. If your installation has never used OAuth sign-in, no account linking is required. Version 5.1.3 uses the same account-binding column as 5.1.2. If you are upgrading from an earlier version, review the [5.1.2 migration guide](#version-5-1-2-migration-guide) for the applicable schema and account-recovery steps.

### Preserve root access in OAuth-only mode

If you run 5.1.3 with `skills.authorization.oAuthOnly=true`, SkillTree rejects local password sign-in, including for existing root accounts. If every root account relies on a local password, you will lose root access after upgrading. First-root setup is unavailable while a root account already exists.

**Before upgrading**, make sure at least one intended root administrator has a SkillTree account they can access through a configured OAuth provider. If needed, have them sign in through the provider to create the account, then have an existing root administrator grant it the Root role in [Settings → Security](/dashboard/user-guide/settings.html#security-settings). From a fresh browser session, verify that the administrator can sign in through the provider and open **Settings → Security**. [Link that account during the upgrade](#link-verified-accounts-for-5-1-3) if it is not already bound.

### Identify the provider accounts to link

Verify ownership against trusted identity-provider records and SkillTree provisioning or sign-in records. A matching username, nickname, or email address alone is insufficient. Start with root and other administrative accounts. Leave accounts with ambiguous ownership unlinked.

| Sign-in method | Provider information to collect |
| --- | --- |
| OpenID Connect (OIDC) | The exact, case-sensitive issuer (`iss`) and subject (`sub`) from a validated ID token issued to the SkillTree client that will be used after upgrading. |
| OAuth-only GitHub or GitLab | The exact configured user-info endpoint URL (`user-info-uri`, including the path) and the provider's numeric account `id`, in decimal without leading zeros. For built-in GitHub configuration, the endpoint is `https://api.github.com/user`. |

Auth0, Azure, Google, Hydra, and Keycloak require OIDC sign-in. Ensure the registration scope (`spring.security.oauth2.client.registration.<registration-id>.scope`) includes `openid` alongside any required profile and email scopes, and that the provider returns a valid ID token. GitHub and GitLab can continue to use OAuth-only sign-in. If a registration uses OIDC, use the issuer and subject even if its profile also supplies a numeric ID.

### 5.1.3 cutover checklist

1. Verify the accounts to link and confirm that at least one intended root administrator will have a working sign-in after the upgrade. If you use OAuth-only mode, [verify OAuth root access before upgrading](#preserve-root-access-in-oauth-only-mode).
2. Block user traffic, including sign-in, and stop all instances running the old version. Upgrade all instances to 5.1.3 and confirm that Flyway has applied the account-binding schema introduced in 5.1.2.
3. While traffic is blocked, [check for legacy GitHub and GitLab ID collisions](#check-for-legacy-github-and-gitlab-id-collisions) if you used either provider. Review any accounts suspected of having been shared. Use the [5.1.2 account recovery guidance](#recover-accounts-previously-shared-by-oauth-and-local-sign-in) for ownership verification, session and credential revocation, and role review. Apply the [5.1.3 binding procedure](#link-verified-accounts-for-5-1-3) for any verified OAuth owner whose account needs a new link.
4. [Clear existing SkillTree browser sessions](#clear-existing-browser-sessions). From a fresh session, confirm that a verified root administrator has their original SkillTree ID and can open a root-only page. For each configured OAuth registration with linked accounts, confirm that a linked user can sign in with their original SkillTree ID and still has the expected access.
5. Reopen traffic when the checks pass.

### Check for legacy GitHub and GitLab ID collisions

The signup fix rejects new local IDs ending in reserved OAuth suffixes written with a dotless `ı` (U+0131). It does not rename or remove existing IDs. With the signup fix alone, an existing collision can still cause an HTTP 500 on the affected user's first OAuth sign-in. In 5.1.3, unlinked GitHub and GitLab sign-ins use a provider-derived ID instead of the old username-based ID. That avoids the original collision for new sign-ins, but it does not move any roles, access, or training history from a legacy record.

In the SkillTree PostgreSQL database, use this read-only query to find existing user IDs ending in `-gıtlab` or `-gıthub`. It includes learner profiles that may not have a sign-in account.

```sql
SELECT user_id FROM user_attrs
WHERE right(user_id, 7) COLLATE "C" IN (U&'-g\0131tlab', U&'-g\0131thub')
ORDER BY user_id;
```

A match is a candidate for review. Verify ownership against trusted records before linking an account, and preserve records whose ownership is unclear.

### Link verified accounts for 5.1.3

Connect with `psql` to the SkillTree database and use the schema managed by Flyway. Use `\set` to set `legacy_user_id` to the exact existing SkillTree user ID and `registration_id` to the lowercase SkillTree OAuth registration ID (for example, `azure`, rather than its provider configuration alias `azuread`). Set the additional variables listed for the sign-in method below. Run `BEGIN;` for each account.

If the verified owner will sign in only through the provider and the account still has a local password, [remove the local password and revoke its reset tokens](#remove-a-local-password-and-revoke-reset-tokens) in the same transaction before applying the binding.

**OpenID Connect:** Set `issuer` and `subject` to the verified `iss` and `sub`.

```sql
UPDATE users
SET oidc_identity = 'oidc-' || encode(sha256(convert_to(:'issuer' || chr(10) || :'subject', 'UTF8')), 'hex')
    || '-' || :'registration_id'
WHERE user_id = :'legacy_user_id' AND oidc_identity IS NULL AND password IS NULL;
```

**OAuth-only GitHub or GitLab:** Set `user_info_uri` to the exact configured endpoint URL and `provider_account_id` to the verified numeric account ID.

```sql
UPDATE users
SET oidc_identity = 'oauth-' || encode(sha256(convert_to(:'user_info_uri' || chr(10) || :'provider_account_id', 'UTF8')), 'hex')
    || '-' || :'registration_id'
WHERE user_id = :'legacy_user_id' AND oidc_identity IS NULL AND password IS NULL;
```

Run `COMMIT;` only if the binding update reports `UPDATE 1`. If it updates zero rows, reports a uniqueness error, or otherwise fails, run `ROLLBACK;` and investigate. A uniqueness error can mean the identity was already linked or created a separate account at sign-in. Preserve both accounts while reviewing the conflict.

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
