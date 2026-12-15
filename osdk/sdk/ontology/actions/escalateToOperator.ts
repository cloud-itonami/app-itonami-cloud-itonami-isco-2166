import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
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
    executionStatus: {
      displayName: 'ExecutionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    workOrderId: {
      displayName: 'WorkOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Escalates a high or safety-critical robot work order to a human operator for review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorDecision: ActionParam.PrimitiveType<'string'>;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workOrderId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a high or safety-critical robot work order to a human operator for review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a high or safety-critical robot work order to a human operator for review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [executionStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorDecision
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workOrderId
 */
export interface escalateToOperator extends ActionDefinition<escalateToOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToOperator';
    description: 'Escalates a high or safety-critical robot work order to a human operator for review.';
    displayName: 'Escalate to Operator';
    modifiedEntities: {
      RobotWorkOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToOperator.ParamsDefinition;
    rid: 'ri.action.escalate-to-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-operator';

    signatures: escalateToOperator.Signatures;
  };
  apiName: 'escalateToOperator';
  type: 'action';
  unsanitizedApiName: 'escalate-to-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToOperator: escalateToOperator = {
  apiName: 'escalateToOperator',
  type: 'action',
  unsanitizedApiName: 'escalate-to-operator',
  osdkMetadata: $osdkMetadata,
};
