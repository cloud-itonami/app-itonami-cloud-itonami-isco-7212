import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveArcWeldingOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    jointId: {
      displayName: 'JointId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    measuredAlignmentOffsetMm: {
      displayName: 'MeasuredAlignmentOffsetMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measuredDefectLengthMm: {
      displayName: 'MeasuredDefectLengthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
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
    weldMethod: {
      displayName: 'WeldMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approve a welding operation after verifying defect-length and alignment-offset invariants; always escalates to human sign-off.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly measuredAlignmentOffsetMm: ActionParam.PrimitiveType<'double'>;

    readonly measuredDefectLengthMm: ActionParam.PrimitiveType<'double'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weldMethod: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a welding operation after verifying defect-length and alignment-offset invariants; always escalates to human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveArcWeldingOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveArcWeldingOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a welding operation after verifying defect-length and alignment-offset invariants; always escalates to human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jointId]
 * @param {ActionParam.PrimitiveType<"double">} measuredAlignmentOffsetMm
 * @param {ActionParam.PrimitiveType<"double">} measuredDefectLengthMm
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} weldMethod
 */
export interface approveArcWeldingOperation extends ActionDefinition<approveArcWeldingOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveArcWeldingOperation';
    description: 'Approve a welding operation after verifying defect-length and alignment-offset invariants; always escalates to human sign-off.';
    displayName: 'Approve Arc Welding Operation';
    modifiedEntities: {
      ArcWeldOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveArcWeldingOperation.ParamsDefinition;
    rid: 'ri.action.approve-arc-welding-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-arc-welding-operation';

    signatures: approveArcWeldingOperation.Signatures;
  };
  apiName: 'approveArcWeldingOperation';
  type: 'action';
  unsanitizedApiName: 'approve-arc-welding-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveArcWeldingOperation: approveArcWeldingOperation = {
  apiName: 'approveArcWeldingOperation',
  type: 'action',
  unsanitizedApiName: 'approve-arc-welding-operation',
  osdkMetadata: $osdkMetadata,
};
