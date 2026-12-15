import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentDecision: {
      displayName: 'CurrentDecision';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invariantsEnforced: {
      displayName: 'InvariantsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastDecisionAt: {
      displayName: 'LastDecisionAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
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
   * Hold a welding operation pending further inspection or human review when invariants are borderline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentDecision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly invariantsEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly lastDecisionAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Hold a welding operation pending further inspection or human review when invariants are borderline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Hold a welding operation pending further inspection or human review when invariants are borderline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentDecision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} invariantsEnforced
 * @param {ActionParam.PrimitiveType<"timestamp">} lastDecisionAt
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface holdGovernanceDecision extends ActionDefinition<holdGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdGovernanceDecision';
    description: 'Hold a welding operation pending further inspection or human review when invariants are borderline.';
    displayName: 'Hold Governance Decision';
    modifiedEntities: {
      WeldingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: holdGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.hold-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-governance-decision';

    signatures: holdGovernanceDecision.Signatures;
  };
  apiName: 'holdGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'hold-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdGovernanceDecision: holdGovernanceDecision = {
  apiName: 'holdGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'hold-governance-decision',
  osdkMetadata: $osdkMetadata,
};
