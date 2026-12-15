import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HygieneScanReport } from './HygieneScanReport.js';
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

export namespace NetworkConnection {
  export type PropertyKeys =
    | 'connId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'localPort'
    | 'ownerPid'
    | 'protocol'
    | 'remoteAddress'
    | 'remotePort'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceReport: $SingleLinkAccessor<HygieneScanReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConnId'
     */
    readonly connId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'LocalPort'
     */
    readonly localPort: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerPid'
     */
    readonly ownerPid: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Protocol'
     */
    readonly protocol: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemoteAddress'
     */
    readonly remoteAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemotePort'
     */
    readonly remotePort: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<NetworkConnection, NetworkConnection.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkConnection.Props = keyof NetworkConnection.Props,
  > = $Osdk.Instance<NetworkConnection, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NetworkConnection.Props = keyof NetworkConnection.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NetworkConnection extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NetworkConnection';
  primaryKeyApiName: 'connId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NetworkConnection.ObjectSet;
    props: NetworkConnection.Props;
    linksType: NetworkConnection.Links;
    strictProps: NetworkConnection.StrictProps;
    requiredProps: 'connId';
    apiName: 'NetworkConnection';
    description: 'An active network connection observed during audit, including local and remote endpoints.';
    displayName: 'Network Connection';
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
      sourceReport: $ObjectMetadata.Link<HygieneScanReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'connId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConnId'
       */
      connId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'LocalPort'
       */
      localPort: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerPid'
       */
      ownerPid: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Protocol'
       */
      protocol: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemoteAddress'
       */
      remoteAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemotePort'
       */
      remotePort: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.NetworkConnection';
    status: 'ACTIVE';
    titleProperty: 'connId';
    type: 'object';
    visibility: undefined;
  };
}

export const NetworkConnection = {
  type: 'object',
  apiName: 'NetworkConnection',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'connId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NetworkConnection',
  },
} satisfies NetworkConnection & { internalDoNotUseMetadata: { rid: string } } as NetworkConnection;
