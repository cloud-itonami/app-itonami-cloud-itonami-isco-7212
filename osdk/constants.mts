export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7212" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-721-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.weldinggovernanceisco7212" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7212" as const;
export const ONTOLOGY_DISPLAY_NAME = "Welding Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7212 welding operations, governing arc-welding and flame-cutting through physics-verified inspection, human-approval gates, and audit-ledger traceability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/welding-governance-isco-7212-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WeldJoint": "jointId",
  "ArcWeldOperation": "operationId",
  "FlammableProximityEvent": "eventId",
  "WeldingAdvisor": "advisorId",
  "WeldingGovernor": "governorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-arc-welding-operation": {
    "objectType": "ArcWeldOperation",
    "primaryKey": "operationId"
  },
  "approve-flammable-proximity": {
    "objectType": "FlammableProximityEvent",
    "primaryKey": "eventId"
  },
  "register-weld-joint": {
    "objectType": "WeldJoint",
    "primaryKey": "jointId"
  },
  "run-welding-advisor": {
    "objectType": "WeldingAdvisor",
    "primaryKey": "advisorId"
  },
  "commit-governance-decision": {
    "objectType": "WeldingGovernor",
    "primaryKey": "governorId"
  },
  "hold-governance-decision": {
    "objectType": "WeldingGovernor",
    "primaryKey": "governorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
