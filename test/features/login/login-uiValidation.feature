Feature: Login - Verify Login UI Validation

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page

    @id:1 @TC-LUI-001 @tandini
    Scenario: User can see all required elements on Login Page
        Then User can see all required elements on Login Page

    @id:2 @TC-LUI-002 @tandini
    Scenario: User can see password field is masked by default
        When User fill Password 'Admin123'
        Then Password characters are masked

    @id:3 @TC-LUI-003 @tandini
    Scenario: User can view password when clicking show password icon
        When User fill Password 'Admin123'
         And User click show Password icon
        Then Password is displayed as plain text

    @id:4 @TC-LUI-004 @tandini
    Scenario: User can see Can't Login popup
        When User clicks Can't Login link
        Then User can see Can't Login popup

    @id:5 @TC-LUI-005 @tandini
    Scenario: User can close Can't Login popup by clicking OK button
        When User clicks Can't Login link
         And User clicks OK button on Can't Login popup
        Then Can't Login popup is closed

    @id:6 @TC-LUI-006 @tandini
    Scenario: User can refresh Login Page by clicking OpenMRS logo
        When User clicks OpenMRS logo
        Then Login Page is refreshed