import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7212 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWeldJoint = defineObject({
  apiName: "WeldJoint",
  displayName: "Weld Joint",
  pluralDisplayName: "Weld Joints",
  description: "A registered joint specification with acceptance ceilings for defect length and alignment offset.",
  primaryKeyPropertyApiName: "jointId",
  titlePropertyApiName: "jointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jointId: str(),
    jointType: str(),
    defectLengthCeilingMm: dbl(),
    alignmentOffsetCeilingMm: dbl(),
    materialGrade: str(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArcWeldOperation = defineObject({
  apiName: "ArcWeldOperation",
  displayName: "Arc Weld Operation",
  pluralDisplayName: "Arc Weld Operations",
  description: "A planned or executed arc-welding operation tied to a specific joint and governed by the WeldingGovernor.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    weldMethod: str(),
    measuredDefectLengthMm: dbl(),
    measuredAlignmentOffsetMm: dbl(),
    confidenceScore: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    jointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlammableProximityEvent = defineObject({
  apiName: "FlammableProximityEvent",
  displayName: "Flammable Proximity Event",
  pluralDisplayName: "Flammable Proximity Events",
  description: "A detected proximity of flammable materials to an active welding zone, requiring human sign-off.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    hazardLevel: str(),
    distanceMm: dbl(),
    detectedAt: ts(),
    requiresHumanSignoff: bool(),
    jointId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldingAdvisor = defineObject({
  apiName: "WeldingAdvisor",
  displayName: "Welding Advisor",
  pluralDisplayName: "Welding Advisors",
  description: "The AI advisory node in the langgraph StateGraph that evaluates welding operations and produces recommendations.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    modelVersion: str(),
    recommendation: str(),
    lastRunAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldingGovernor = defineObject({
  apiName: "WeldingGovernor",
  displayName: "Welding Governor",
  pluralDisplayName: "Welding Governors",
  description: "The governance node that gates welding operations, enforcing hard invariants and routing to human approval when required.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    currentDecision: str(),
    invariantsEnforced: bool(),
    lastDecisionAt: ts(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing governance decisions, approvals, and state transitions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    immutable: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJointHasOperation = defineLink({
  apiName: "jointHasOperation",
  one: {
    object: objWeldJoint,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArcWeldOperation,
    metadata: {
      apiName: "joint",
      displayName: "joint",
      pluralDisplayName: "joint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jointId",
});

export const linkOperationAdvisedBy = defineLink({
  apiName: "operationAdvisedBy",
  one: {
    object: objArcWeldOperation,
    metadata: {
      apiName: "advisors",
      displayName: "advisors",
      pluralDisplayName: "advisors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldingAdvisor,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationGovernedBy = defineLink({
  apiName: "operationGovernedBy",
  one: {
    object: objArcWeldOperation,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldingGovernor,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkGovernorRecordsEntry = defineLink({
  apiName: "governorRecordsEntry",
  one: {
    object: objWeldingGovernor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkJointHasProximityEvent = defineLink({
  apiName: "jointHasProximityEvent",
  one: {
    object: objWeldJoint,
    metadata: {
      apiName: "proximityEvents",
      displayName: "proximityEvents",
      pluralDisplayName: "proximityEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlammableProximityEvent,
    metadata: {
      apiName: "joint",
      displayName: "joint",
      pluralDisplayName: "joint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jointId",
});

export const actionApproveArcWeldingOperation = defineCreateObjectAction({
  objectType: objArcWeldOperation,
  apiName: "approve-arc-welding-operation",
  displayName: "Approve Arc Welding Operation",
  description: "Approve a welding operation after verifying defect-length and alignment-offset invariants; always escalates to human sign-off.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    weldMethod: reqStr(),
    measuredDefectLengthMm: reqDbl(),
    measuredAlignmentOffsetMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveFlammableProximity = defineCreateObjectAction({
  objectType: objFlammableProximityEvent,
  apiName: "approve-flammable-proximity",
  displayName: "Approve Flammable Proximity",
  description: "Approve or dismiss a flammable proximity event; always requires human sign-off regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    hazardLevel: reqStr(),
    distanceMm: reqDbl(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterWeldJoint = defineCreateObjectAction({
  objectType: objWeldJoint,
  apiName: "register-weld-joint",
  displayName: "Register Weld Joint",
  description: "Register a new weld joint with its acceptance ceilings for defect length and alignment offset.",
  status: "active",
  parameterConfiguration: {
    jointId: reqStr(),
    jointType: reqStr(),
    defectLengthCeilingMm: reqDbl(),
    alignmentOffsetCeilingMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunWeldingAdvisor = defineCreateObjectAction({
  objectType: objWeldingAdvisor,
  apiName: "run-welding-advisor",
  displayName: "Run Welding Advisor",
  description: "Execute the advisor node to evaluate a welding operation and produce a recommendation.",
  status: "active",
  parameterConfiguration: {
    advisorId: reqStr(),
    modelVersion: reqStr(),
    recommendation: reqStr(),
    lastRunAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitGovernanceDecision = defineCreateObjectAction({
  objectType: objWeldingGovernor,
  apiName: "commit-governance-decision",
  displayName: "Commit Governance Decision",
  description: "Commit the governor's decision to proceed with a welding operation after all invariants pass.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    currentDecision: reqStr(),
    invariantsEnforced: reqBool(),
    lastDecisionAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldGovernanceDecision = defineCreateObjectAction({
  objectType: objWeldingGovernor,
  apiName: "hold-governance-decision",
  displayName: "Hold Governance Decision",
  description: "Hold a welding operation pending further inspection or human review when invariants are borderline.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    currentDecision: reqStr(),
    invariantsEnforced: reqBool(),
    lastDecisionAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
