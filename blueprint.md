
# Blueprint

## Overview

This document outlines the structure and features of the Angular application.

## Implemented Features

### Initial Setup
- A basic Angular application structure has been created.

## Current Task: Implement `HelloCard` Component

### Plan
1.  **Create `HelloCard` Component:**
    -   Generate a new standalone component named `HelloCard`.
    -   It will have a `name` input property using the `input()` function with a default value of `'invitado'`.
    -   The template will display a greeting: `Hola, {{ name() }}!`.
    -   It will use `ChangeDetectionStrategy.OnPush`.

2.  **Integrate into `AppComponent`:**
    -   Import the `HelloCard` component into `AppComponent`.
    -   Add two instances of the `<app-hello-card>` to the `AppComponent` template:
        -   One with the `name` input bound to a static string (`'María'`).
        -   One without any inputs to demonstrate the default value.
