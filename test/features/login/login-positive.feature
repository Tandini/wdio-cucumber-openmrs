Feature: Login - Verify Login Positive Scenarios

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page
   

    @id:1 @TC-LP-001 @tandini
    Scenario: User can login successfully with valid username, password, and location
        When User fill Username 'admin'
         And User fill Password 'Admin123'
         And User select Location 'Pharmacy'
         And User click Log In button
        Then User Login successfully

    @id:2 @TC-LP-002 @tandini
    Scenario Outline: User can login successfully using different location
        When User fill Username 'admin'
         And User fill Password 'Admin123'
         And User select Location '<location>'
         And User click Log In button
        Then User Login successfully
    Examples:
            | location          |
            | Inpatient Ward    |
            | Isolation Ward    |
            | Laboratory        |
            | Outpatient Clinic |
            | Pharmacy          |
            | Registration Desk |