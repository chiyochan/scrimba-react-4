C4Context
title Example Application Design - System Context

Person(business_analyst, "Business Analyst", "Configures workflows and monitors process performance.")
Person(system_admin, "System Administrator", "Manages integrations, users, and system settings.")

System(workflow_engine, "Workflow Engine", "Executes configured business processes.")
System_Ext(crm_integration, "CRM Integration", "External system providing customer data via REST APIs.")

Rel(business_analyst, api_service, "Configures workflows and triggers executions.")
Rel(api_service, crm_integration, "Sends and receives customer data from CRM.")
Rel(api_service, database, "Persists process states and configurations.")
Rel(system_admin, api_service, "Manages integrations and security controls.")

System_Boundary(workflow_engine_boundary, "Workflow Engine") {
  Container(api_service, "API Service", "Node.js", "Exposes APIs for workflow configuration and execution.")
  Container(database, "Database", "PostgreSQL", "Stores process data, configuration, and user state.")
}

System_Boundary(crm_integration_boundary, "CRM Integration") {
  Container(sync_module, "Sync Module", "", "Syncs customer data between CRM and workflow system.")
  Container(error_handler, "Error Handler", "", "Logs and retries failed sync operations.")
}
