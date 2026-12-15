import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWeldJoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    alignmentOffsetCeilingMm: {
      displayName: 'AlignmentOffsetCeilingMm';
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
    defectLengthCeilingMm: {
      displayName: 'DefectLengthCeilingMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: false;
      type: 'string';
    };
    jointType: {
      displayName: 'JointType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
  };

  /**
   * Register a new weld joint with its acceptance ceilings for defect length and alignment offset.
   */
  export interface Params {
    readonly alignmentOffsetCeilingMm: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectLengthCeilingMm: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jointId: ActionParam.PrimitiveType<'string'>;

    readonly jointType: ActionParam.PrimitiveType<'string'>;

    readonly materialGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new weld joint with its acceptance ceilings for defect length and alignment offset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWeldJoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWeldJoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new weld joint with its acceptance ceilings for defect length and alignment offset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} alignmentOffsetCeilingMm
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} defectLengthCeilingMm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jointId
 * @param {ActionParam.PrimitiveType<"string">} jointType
 * @param {ActionParam.PrimitiveType<"string">} [materialGrade]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWeldJoint extends ActionDefinition<registerWeldJoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWeldJoint';
    description: 'Register a new weld joint with its acceptance ceilings for defect length and alignment offset.';
    displayName: 'Register Weld Joint';
    modifiedEntities: {
      WeldJoint: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWeldJoint.ParamsDefinition;
    rid: 'ri.action.register-weld-joint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-weld-joint';

    signatures: registerWeldJoint.Signatures;
  };
  apiName: 'registerWeldJoint';
  type: 'action';
  unsanitizedApiName: 'register-weld-joint';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWeldJoint: registerWeldJoint = {
  apiName: 'registerWeldJoint',
  type: 'action',
  unsanitizedApiName: 'register-weld-joint',
  osdkMetadata: $osdkMetadata,
};
