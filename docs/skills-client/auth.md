# Authentication

<conditional visibilityFlag="allAuthModes">

Your authentication mode determines whether your integration needs an authentication endpoint.
- In [Password Auth Mode](/dashboard/install-guide/installModes.html#password-auth-mode): Production based installation will require you to implement an authentication endpoint. The goal of the endpoint is to authenticate a specific user so that the skills display and skills reporting can be properly secured.
- In [PKI Mode](/dashboard/install-guide/installModes.html#pki-auth-mode): User's id is derived implicitly from the certificate, an **authentication endpoint is not required**  

</conditional>

<form-and-pki
    section-id="authentication-mode"
    section-title="Authentication"
    pki-path="/skills-client/auth/authPKI.md"
    form-path="/skills-client/auth/authForm.md"/>

