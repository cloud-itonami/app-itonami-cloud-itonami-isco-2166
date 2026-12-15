import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBrandOverride {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    brandName: {
      displayName: 'BrandName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    colorPalette: {
      displayName: 'ColorPalette';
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
    guidelineId: {
      displayName: 'GuidelineId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overrideAllowed: {
      displayName: 'OverrideAllowed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    typographySet: {
      displayName: 'TypographySet';
      multiplicity: false;
      nullable: true;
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
   * Grants a governor-approved override for a brand guideline constraint.
   */
  export interface Params {
    readonly brandName: ActionParam.PrimitiveType<'string'>;

    readonly colorPalette: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guidelineId: ActionParam.PrimitiveType<'string'>;

    readonly overrideAllowed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly typographySet?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants a governor-approved override for a brand guideline constraint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBrandOverride.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBrandOverride.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants a governor-approved override for a brand guideline constraint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} brandName
 * @param {ActionParam.PrimitiveType<"string">} colorPalette
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guidelineId
 * @param {ActionParam.PrimitiveType<"boolean">} [overrideAllowed]
 * @param {ActionParam.PrimitiveType<"string">} [typographySet]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBrandOverride extends ActionDefinition<approveBrandOverride.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBrandOverride';
    description: 'Grants a governor-approved override for a brand guideline constraint.';
    displayName: 'Approve Brand Override';
    modifiedEntities: {
      BrandGuideline: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBrandOverride.ParamsDefinition;
    rid: 'ri.action.approve-brand-override';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-brand-override';

    signatures: approveBrandOverride.Signatures;
  };
  apiName: 'approveBrandOverride';
  type: 'action';
  unsanitizedApiName: 'approve-brand-override';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBrandOverride: approveBrandOverride = {
  apiName: 'approveBrandOverride',
  type: 'action',
  unsanitizedApiName: 'approve-brand-override',
  osdkMetadata: $osdkMetadata,
};
