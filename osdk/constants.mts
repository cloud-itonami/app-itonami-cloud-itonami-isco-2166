export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2166" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.graphicdesignstudioisco2166" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2166" as const;
export const ONTOLOGY_DISPLAY_NAME = "Graphic Design Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent graphic and multimedia design studio (ISCO-08 2166) where a print-proofing robot executes physical work under a governor-gated actor, with project, licensing, and print-qua" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/graphic-design-studio-isco-2166-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DesignProject": "entityId",
  "PrintProofJob": "entityId",
  "LicenseRecord": "entityId",
  "RobotWorkOrder": "entityId",
  "BrandGuideline": "entityId",
  "StudioOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-proof-job": {
    "objectType": "PrintProofJob",
    "primaryKey": "entityId"
  },
  "verify-license": {
    "objectType": "LicenseRecord",
    "primaryKey": "entityId"
  },
  "escalate-to-operator": {
    "objectType": "RobotWorkOrder",
    "primaryKey": "entityId"
  },
  "approve-brand-override": {
    "objectType": "BrandGuideline",
    "primaryKey": "entityId"
  },
  "complete-design-project": {
    "objectType": "DesignProject",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
