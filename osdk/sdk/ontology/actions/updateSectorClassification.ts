import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSectorClassification {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    parentSectorCode: {
      displayName: 'ParentSectorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorName: {
      displayName: 'SectorName';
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
   * Updates or creates an ISIC-based sector classification record, refreshing the member count and last-updated timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly parentSectorCode: ActionParam.PrimitiveType<'string'>;

    readonly sectorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates or creates an ISIC-based sector classification record, refreshing the member count and last-updated timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSectorClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSectorClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates or creates an ISIC-based sector classification record, refreshing the member count and last-updated timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"string">} parentSectorCode
 * @param {ActionParam.PrimitiveType<"string">} sectorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSectorClassification extends ActionDefinition<updateSectorClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSectorClassification';
    description: 'Updates or creates an ISIC-based sector classification record, refreshing the member count and last-updated timestamp.';
    displayName: 'Update Sector Classification';
    modifiedEntities: {
      SectorClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSectorClassification.ParamsDefinition;
    rid: 'ri.action.update-sector-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-sector-classification';

    signatures: updateSectorClassification.Signatures;
  };
  apiName: 'updateSectorClassification';
  type: 'action';
  unsanitizedApiName: 'update-sector-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSectorClassification: updateSectorClassification = {
  apiName: 'updateSectorClassification',
  type: 'action',
  unsanitizedApiName: 'update-sector-classification',
  osdkMetadata: $osdkMetadata,
};
