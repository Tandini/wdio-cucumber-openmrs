Feature: Homepage - Verify Homepage Access and Components

    Background: Open OpenMRS Login Page
        Given a web browser is on the OpenMRS Login Page
         When User fill Username 'admin'
          And User fill Password 'Admin123'
          And User select Location 'Pharmacy'
          And User click Log In button
   

    @id:3 @TC-HP-003 @tandini
    Scenario Outline: User can navigate to each homepage menu
        When User click menu '<menu>'
        Then User should be redirected to '<page>' page

    Examples:
        | menu                     | page                      |
        | Find Patient Record      | Find Patient Record       |
        | Active Visits            | Active Visits             |
        | Capture Vitals           | Capture Vitals            |
        | Register a patient       | Register a patient        |
        | Appointment Scheduling   | Appointment Scheduling    |
        | Reports                  | Reports                   |
        | Data Management          | Data Management           |
        | Configure Metadata       | Configure Metadata        |
        | System Administration    | System Administration     |