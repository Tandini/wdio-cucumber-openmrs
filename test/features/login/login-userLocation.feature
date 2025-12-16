Feature: Login - Verify User Location After Login

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page
   

    @id:3 @TC-LP-003 @tandini
    Scenario Outline: User can see current location after login
        When User fill Username 'admin'
         And User fill Password 'Admin123'
         And User select Location '<location>'
         And User click Log In button
        Then User can see current location as '<location>'
    Examples:
            | location          |
            | Inpatient Ward    |
            | Isolation Ward    |
            | Laboratory        |
            | Outpatient Clinic |
            | Pharmacy          |
            | Registration Desk |
