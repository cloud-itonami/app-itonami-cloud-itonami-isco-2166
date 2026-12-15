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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2166 under ADR-2608130100 and ADR-0093.",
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

export const objDesignProject = defineObject({
  apiName: "DesignProject",
  displayName: "Design Project",
  pluralDisplayName: "Design Projects",
  description: "A commissioned graphic or multimedia design project managed by the studio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    projectStatus: str(),
    budgetAmount: dbl(),
    deadline: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintProofJob = defineObject({
  apiName: "PrintProofJob",
  displayName: "Print Proof Job",
  pluralDisplayName: "Print Proof Jobs",
  description: "A physical proof-printing task dispatched to the print-proofing robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proofId: str(),
    materialType: str(),
    colorProfile: str(),
    scanQualityScore: dbl(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicenseRecord = defineObject({
  apiName: "LicenseRecord",
  displayName: "License Record",
  pluralDisplayName: "License Records",
  description: "A licensing record for fonts, stock assets, or brand guidelines used in a project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseId: str(),
    assetSource: str(),
    licenseTier: str(),
    isVerified: bool(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotWorkOrder = defineObject({
  apiName: "RobotWorkOrder",
  displayName: "Robot Work Order",
  pluralDisplayName: "Robot Work Orders",
  description: "A work order issued to the print-proofing robot, gated by the Graphic Design Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderId: str(),
    governorDecision: str(),
    riskLevel: str(),
    executionStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrandGuideline = defineObject({
  apiName: "BrandGuideline",
  displayName: "Brand Guideline",
  pluralDisplayName: "Brand Guidelines",
  description: "A brand guideline document or set of constraints associated with a project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guidelineId: str(),
    brandName: str(),
    colorPalette: str(),
    typographySet: str(),
    overrideAllowed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStudioOperator = defineObject({
  apiName: "StudioOperator",
  displayName: "Studio Operator",
  pluralDisplayName: "Studio Operators",
  description: "A human operator who reviews governor escalations and authorizes safety-critical actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorId: str(),
    displayName: str(),
    clearanceLevel: str(),
    lastActiveAt: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsProofJob = defineLink({
  apiName: "projectContainsProofJob",
  one: {
    object: objDesignProject,
    metadata: {
      apiName: "proofJobs",
      displayName: "proofJobs",
      pluralDisplayName: "proofJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintProofJob,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProofJobRequiresLicense = defineLink({
  apiName: "proofJobRequiresLicense",
  one: {
    object: objPrintProofJob,
    metadata: {
      apiName: "requiredLicenses",
      displayName: "requiredLicenses",
      pluralDisplayName: "requiredLicenses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseRecord,
    metadata: {
      apiName: "sourceProofJob",
      displayName: "sourceProofJob",
      pluralDisplayName: "sourceProofJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesBrandGuideline = defineLink({
  apiName: "projectUsesBrandGuideline",
  one: {
    object: objDesignProject,
    metadata: {
      apiName: "brandGuidelines",
      displayName: "brandGuidelines",
      pluralDisplayName: "brandGuidelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrandGuideline,
    metadata: {
      apiName: "appliedProject",
      displayName: "appliedProject",
      pluralDisplayName: "appliedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotWorkOrderExecutedByOperator = defineLink({
  apiName: "robotWorkOrderExecutedByOperator",
  one: {
    object: objRobotWorkOrder,
    metadata: {
      apiName: "reviewingOperators",
      displayName: "reviewingOperators",
      pluralDisplayName: "reviewingOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStudioOperator,
    metadata: {
      apiName: "assignedWorkOrder",
      displayName: "assignedWorkOrder",
      pluralDisplayName: "assignedWorkOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrandGuidelineConstrainsProofJob = defineLink({
  apiName: "brandGuidelineConstrainsProofJob",
  one: {
    object: objBrandGuideline,
    metadata: {
      apiName: "constrainedProofJobs",
      displayName: "constrainedProofJobs",
      pluralDisplayName: "constrainedProofJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintProofJob,
    metadata: {
      apiName: "governingGuideline",
      displayName: "governingGuideline",
      pluralDisplayName: "governingGuideline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchProofJob = defineCreateObjectAction({
  objectType: objPrintProofJob,
  apiName: "dispatch-proof-job",
  displayName: "Dispatch Proof Job",
  description: "Dispatches a print proof job to the print-proofing robot after governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proofId: reqStr(),
    materialType: reqStr(),
    colorProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLicense = defineCreateObjectAction({
  objectType: objLicenseRecord,
  apiName: "verify-license",
  displayName: "Verify License",
  description: "Marks a license record as verified after confirming validity and scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseId: reqStr(),
    assetSource: reqStr(),
    licenseTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToOperator = defineCreateObjectAction({
  objectType: objRobotWorkOrder,
  apiName: "escalate-to-operator",
  displayName: "Escalate to Operator",
  description: "Escalates a high or safety-critical robot work order to a human operator for review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderId: reqStr(),
    governorDecision: reqStr(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBrandOverride = defineCreateObjectAction({
  objectType: objBrandGuideline,
  apiName: "approve-brand-override",
  displayName: "Approve Brand Override",
  description: "Grants a governor-approved override for a brand guideline constraint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guidelineId: reqStr(),
    brandName: reqStr(),
    colorPalette: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDesignProject = defineCreateObjectAction({
  objectType: objDesignProject,
  apiName: "complete-design-project",
  displayName: "Complete Design Project",
  description: "Transitions a design project to delivered status and archives associated records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    projectStatus: reqStr(),
    budgetAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
