# Project Experience: Clinical Trial Management System (CTMS)

## Project Overview

**Project Name:** Clinical Trial Management System / Smart Trial Tracker  
**Domain:** Clinical Research, Clinical Trial Operations, Healthcare Technology  
**Role:** Full Stack Developer / Backend Developer / React + .NET Developer  
**Duration:** [Add your project duration]  
**Project Type:** Enterprise web application  
**Repository:** Private / Internal

Clinical Trial Management System (CTMS), also referred to as Smart Trial Tracker, is an enterprise web application designed to support clinical trial operations from study planning through site management, visit execution, CRF handling, data clarification workflows, audit tracking, and reporting.

The application helps clinical research teams manage study sites, investigators, CRA visits, CRF data, DCF queries, action items, mail communication, dashboards, and operational reports through a centralized web platform.

## Problem Statement

Clinical trial operations involve multiple teams, sites, visits, documents, approvals, and compliance-driven workflows. Managing these activities manually or across disconnected tools can lead to delays, missed follow-ups, limited visibility, and inconsistent audit tracking.

This project provides a structured digital platform to improve visibility, standardize workflows, reduce manual coordination, and support traceable clinical trial execution.

## My Contribution

- Developed and enhanced modules for clinical trial workflows including site management, visit planning, CRF processing, DCF handling, action items, dashboards, and reports.
- Built and maintained REST APIs using ASP.NET Core Web API with Entity Framework Core and SQL Server.
- Implemented frontend screens and workflows using React, React Router, Axios, Tailwind CSS, reusable UI components, modals, data grids, calendars, and report views.
- Integrated authentication/session handling, project context, user profile permissions, and audit value propagation across the application.
- Worked on clinical workflow features such as CRA visit scheduling, PI confirmation, follow-up flows, CRF data capture, DCF review lifecycle, and report generation.
- Added support for email-based workflows using Microsoft Graph integration for visit confirmations and follow-up communication.
- Contributed to automated API test coverage using xUnit, Moq, and EF Core InMemory to validate helpers, services, controllers, and workflow behavior.
- Supported local build and test automation through PowerShell scripts for restore, publish, and test execution.

## Key Features

- **Dashboard and Project Monitoring:** Operational dashboard views for trial progress, project-level metrics, pending tasks, and user-specific notifications.
- **Site and Investigator Management:** Site listing, site feasibility, investigator management, CRA assignment, rating, and site selection workflows.
- **AI-Assisted Site Suggestions:** Configurable AI-based site suggestion support with CSV import and mapped site data processing.
- **Visit Planning and Execution:** Visit scheduling planner, visit calendar, CRA visit management, execution modals, PI confirmation, follow-up confirmation, and email action links.
- **CRF Management:** CRF template/page management, CRF form handling, CRF upload support, and dynamic CRF viewing.
- **DCF Workflow:** Data Clarification Form handling with reviewer comments, raise/resolve/close workflow, status rules, history tracking, and stage-based routing.
- **Action Item Tracking:** Create, view, reply, and manage action items linked with clinical workflows.
- **Audit Trail:** Audit tracking for important operations, field-level changes, login/logout activity, and compliance reporting.
- **Reports:** Audit reports, DCF reports, action item reports, CRF data reports, CRA visit reports, login/logout reports, and export-oriented report screens.
- **Mail Management:** Centralized mail template and communication management for clinical operations.

## Technology Stack

### Backend

- ASP.NET Core Web API (.NET 8)
- Entity Framework Core 8
- SQL Server
- AutoMapper
- FluentValidation
- Swagger / OpenAPI
- Serilog
- Microsoft Graph
- JWT/session-based authentication support
- Internal SS.WebCore / SS.InfraCore integrations

### Frontend

- React 19
- React Router 7
- Axios
- Tailwind CSS
- CRACO
- FullCalendar
- Chart.js
- TinyMCE
- jsPDF / PDF utilities
- Excel export utilities
- Reusable modal, grid, pagination, notification, and form components

### Testing and Build

- xUnit
- Moq
- EF Core InMemory
- PowerShell build and test scripts
- Local API publish pipeline
- TRX test result generation

## Architecture Summary

The system follows a client-server architecture:

- The React frontend provides authenticated user workflows, route-based pages, shared layout components, contextual project/session state, and reusable clinical UI components.
- The ASP.NET Core API exposes domain-specific REST endpoints for visits, sites, CRFs, DCFs, reports, audit, action items, mail, authentication, and dashboard operations.
- Entity Framework Core maps application entities to SQL Server tables and supports service-layer business logic.
- Dedicated services handle CRF workflow rules, DCF stage processing, audit recording, dashboard metrics, operation access, mail workflows, report generation, and AI-assisted site suggestion parsing.
- Unit tests validate key helpers, services, controller responses, mapping profiles, and business rules using in-memory test infrastructure.

## Engineering Highlights

- Implemented dynamic CRF and DCF workflows that support reviewer comments, stage-based transitions, history tracking, and status-based actions.
- Designed API flows to preserve audit metadata such as recorded-by user, project context, time zone values, and session-derived identity details.
- Built reusable React components for forms, tables, modals, alerts, pagination, electronic signature prompts, and report screens.
- Added operational reporting capabilities across audit trail, DCF status, CRF data, CRA visits, action items, and login/logout activity.
- Integrated Microsoft Graph-based email workflows for clinical visit approval and follow-up actions.
- Improved testability by using controller-level tests, service tests, helper validation, AutoMapper smoke tests, and EF Core InMemory support.
- Created local automation scripts to restore dependencies, publish the API, and execute API tests consistently.

## Business Impact

- Improved visibility into clinical trial operations through dashboards, reports, and centralized workflow tracking.
- Reduced manual coordination by digitizing site selection, visit scheduling, PI confirmation, follow-up, CRF, DCF, and action item workflows.
- Supported compliance-oriented traceability through audit trail, login/logout reporting, and controlled workflow status changes.
- Helped standardize clinical trial execution across sites, investigators, CRAs, project managers, and reviewers.

## Challenges Solved

- Managed complex clinical workflows where records move through multiple review stages and user roles.
- Preserved project/session context across frontend and backend operations.
- Balanced dynamic CRF/DCF behavior with structured validation and auditable status transitions.
- Supported report generation and export workflows for operational and compliance use cases.
- Built local test automation without requiring a live SQL Server dependency.

## Resume-Friendly Bullet Points

- Developed a full-stack Clinical Trial Management System using React, ASP.NET Core Web API, EF Core, and SQL Server to manage sites, visits, CRFs, DCFs, reports, audit trails, and action items.
- Implemented clinical workflow modules for CRA visit scheduling, PI confirmation, CRF data handling, DCF reviewer comments, stage transitions, and follow-up actions.
- Built reusable React components and route-based pages for dashboards, reports, site management, visit planning, CRF management, audit trail, and mail management.
- Designed and maintained REST APIs with service-layer business logic, AutoMapper mappings, FluentValidation, Serilog logging, and SQL Server persistence.
- Integrated Microsoft Graph email workflows and session/project context handling for authenticated clinical operations.
- Added API unit test coverage using xUnit, Moq, and EF Core InMemory, with PowerShell scripts for repeatable local build and test execution.

## Short Portfolio Version

Clinical Trial Management System is a full-stack enterprise application for managing clinical trial operations including study sites, investigators, CRA visits, CRFs, DCF workflows, audit trails, action items, mail communication, dashboards, and reports. I contributed to both the React frontend and ASP.NET Core Web API backend, implementing clinical workflows, reusable UI components, SQL Server-backed APIs, email integration, audit/session handling, and automated API tests.

## Tech Tags

`React` `ASP.NET Core` `.NET 8` `Entity Framework Core` `SQL Server` `REST API` `Clinical Trial Management` `Healthcare IT` `CRF` `DCF` `Audit Trail` `Microsoft Graph` `xUnit` `Moq` `Tailwind CSS`

## Notes Before Publishing

- Replace placeholders such as role, duration, company/client name, and project links before adding this to a public portfolio.
- Do not publish internal API URLs, database names, credentials, screenshots, or confidential clinical trial data.
- If the project is private or client-owned, describe it as an internal enterprise clinical trial management platform.
