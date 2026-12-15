import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveFlammableProximity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distanceMm: {
      displayName: 'DistanceMm';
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
    eventId: {
      displayName: 'EventId';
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
    hazardLevel: {
      displayName: 'HazardLevel';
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
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Approve or dismiss a flammable proximity event; always requires human sign-off regardless of confidence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distanceMm: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardLevel: ActionParam.PrimitiveType<'string'>;

    readonly jointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanSignoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve or dismiss a flammable proximity event; always requires human sign-off regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveFlammableProximity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveFlammableProximity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve or dismiss a flammable proximity event; always requires human sign-off regardless of confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"double">} distanceMm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hazardLevel
 * @param {ActionParam.PrimitiveType<"string">} [jointId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanSignoff]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveFlammableProximity extends ActionDefinition<approveFlammableProximity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveFlammableProximity';
    description: 'Approve or dismiss a flammable proximity event; always requires human sign-off regardless of confidence.';
    displayName: 'Approve Flammable Proximity';
    modifiedEntities: {
      FlammableProximityEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: approveFlammableProximity.ParamsDefinition;
    rid: 'ri.action.approve-flammable-proximity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-flammable-proximity';

    signatures: approveFlammableProximity.Signatures;
  };
  apiName: 'approveFlammableProximity';
  type: 'action';
  unsanitizedApiName: 'approve-flammable-proximity';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveFlammableProximity: approveFlammableProximity = {
  apiName: 'approveFlammableProximity',
  type: 'action',
  unsanitizedApiName: 'approve-flammable-proximity',
  osdkMetadata: $osdkMetadata,
};
