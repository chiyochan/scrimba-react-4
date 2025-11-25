C4Component
title API Service - Component Diagram

Container(api_service, "API Service", "Node.js", "Exposes APIs for workflow configuration and execution.")

Component(request_handler, "Request Handler", "", "Validates and routes incoming API calls.")
Component(workflow_executor, "Workflow Executor", "", "Orchestrates workflow steps and state transitions.")

Rel(api_service, request_handler, "Uses")
Rel(api_service, workflow_executor, "Uses")