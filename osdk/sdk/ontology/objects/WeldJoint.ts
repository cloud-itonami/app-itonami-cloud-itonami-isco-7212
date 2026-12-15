import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ArcWeldOperation } from './ArcWeldOperation.js';
import type { FlammableProximityEvent } from './FlammableProximityEvent.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WeldJoint {
  export type PropertyKeys =
    | 'alignmentOffsetCeilingMm'
    | 'createdAt'
    | 'defectLengthCeilingMm'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jointId'
    | 'jointType'
    | 'materialGrade'
    | 'registeredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operations: ArcWeldOperation.ObjectSet;
    readonly proximityEvents: FlammableProximityEvent.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AlignmentOffsetCeilingMm'
     */
    readonly alignmentOffsetCeilingMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefectLengthCeilingMm'
     */
    readonly defectLengthCeilingMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JointId'
     */
    readonly jointId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'JointType'
     */
    readonly jointType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialGrade'
     */
    readonly materialGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WeldJoint, WeldJoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WeldJoint.Props = keyof WeldJoint.Props,
  > = $Osdk.Instance<WeldJoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WeldJoint.Props = keyof WeldJoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WeldJoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WeldJoint';
  primaryKeyApiName: 'jointId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WeldJoint.ObjectSet;
    props: WeldJoint.Props;
    linksType: WeldJoint.Links;
    strictProps: WeldJoint.StrictProps;
    requiredProps: 'jointId';
    apiName: 'WeldJoint';
    description: 'A registered joint specification with acceptance ceilings for defect length and alignment offset.';
    displayName: 'Weld Joint';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operations: $ObjectMetadata.Link<ArcWeldOperation, true>;
      proximityEvents: $ObjectMetadata.Link<FlammableProximityEvent, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'jointId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AlignmentOffsetCeilingMm'
       */
      alignmentOffsetCeilingMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefectLengthCeilingMm'
       */
      defectLengthCeilingMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JointId'
       */
      jointId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JointType'
       */
      jointType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialGrade'
       */
      materialGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WeldJoint';
    status: 'ACTIVE';
    titleProperty: 'jointId';
    type: 'object';
    visibility: undefined;
  };
}

export const WeldJoint = {
  type: 'object',
  apiName: 'WeldJoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jointId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WeldJoint',
  },
} satisfies WeldJoint & { internalDoNotUseMetadata: { rid: string } } as WeldJoint;
