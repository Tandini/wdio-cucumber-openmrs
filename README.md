# QA Automation Technical Test

## Overview
This repository contains a QA Automation Technical Test focused on validating **critical application behaviors** using **BDD (Cucumber)** and **WebdriverIO**.  
The emphasis is on **test design quality, clarity, and maintainability**, not on the number of test cases.

---

## Goals
- Validate core behaviors with meaningful coverage
- Apply risk-based testing (avoid redundant scenarios)
- Maintain clear separation between features, steps, and page objects

---

## Prerequisites
- Node.js 14.x (tested during development)
- npm 6.x

---

## Tech Stack
- WebdriverIO
- Cucumber (BDD)
- JavaScript
- Page Object Model

---

## Test Scope

### Login
- Successful and failed login
- Input validation
- Location-based login context
- Session access control

### Homepage
- Homepage accessibility after login
- Access restriction without authentication
- Navigation to key modules

---

## Structure Overview
- **features/** grouped by behavior (login, homepage)
- **stepdefinitions/** describe behavior only
- **pageobjects/** handle UI interaction and selectors

---

## Run Tests
- Install dependencies:
npm install

- Run all tests:
npx wdio run wdio.conf.js

- Run specific feature file:
npx wdio run wdio.conf.js --spec test/features/login/login-positive.feature