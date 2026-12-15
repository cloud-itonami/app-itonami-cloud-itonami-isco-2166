import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchProofJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    colorProfile: {
      displayName: 'ColorProfile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofId: {
      displayName: 'ProofId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scanQualityScore: {
      displayName: 'ScanQualityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Dispatches a print proof job to the print-proofing robot after governor approval.
   */
  export interface Params {
    readonly colorProfile: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly proofId: ActionParam.PrimitiveType<'string'>;

    readonly scanQualityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a print proof job to the print-proofing robot after governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchProofJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchProofJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches a print proof job to the print-proofing robot after governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} colorProfile
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} proofId
 * @param {ActionParam.PrimitiveType<"double">} [scanQualityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchProofJob extends ActionDefinition<dispatchProofJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchProofJob';
    description: 'Dispatches a print proof job to the print-proofing robot after governor approval.';
    displayName: 'Dispatch Proof Job';
    modifiedEntities: {
      PrintProofJob: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchProofJob.ParamsDefinition;
    rid: 'ri.action.dispatch-proof-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-proof-job';

    signatures: dispatchProofJob.Signatures;
  };
  apiName: 'dispatchProofJob';
  type: 'action';
  unsanitizedApiName: 'dispatch-proof-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchProofJob: dispatchProofJob = {
  apiName: 'dispatchProofJob',
  type: 'action',
  unsanitizedApiName: 'dispatch-proof-job',
  osdkMetadata: $osdkMetadata,
};
