import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDesignProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadline: {
      displayName: 'Deadline';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectStatus: {
      displayName: 'ProjectStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Transitions a design project to delivered status and archives associated records.
   */
  export interface Params {
    readonly budgetAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly projectStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a design project to delivered status and archives associated records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDesignProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDesignProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a design project to delivered status and archives associated records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadline]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"string">} projectStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeDesignProject extends ActionDefinition<completeDesignProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDesignProject';
    description: 'Transitions a design project to delivered status and archives associated records.';
    displayName: 'Complete Design Project';
    modifiedEntities: {
      DesignProject: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDesignProject.ParamsDefinition;
    rid: 'ri.action.complete-design-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-design-project';

    signatures: completeDesignProject.Signatures;
  };
  apiName: 'completeDesignProject';
  type: 'action';
  unsanitizedApiName: 'complete-design-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDesignProject: completeDesignProject = {
  apiName: 'completeDesignProject',
  type: 'action',
  unsanitizedApiName: 'complete-design-project',
  osdkMetadata: $osdkMetadata,
};
