import { ConnectorConfig, DataConnect, QueryRef, QueryPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface QryInsertUserData {
  userss: ({
    name?: string | null;
    email?: string | null;
  })[];
}

export interface Users_Key {
  userid: string;
  __typename?: 'Users_Key';
}

interface QryInsertUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryInsertUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryInsertUserData, undefined>;
  operationName: string;
}
export const qryInsertUserRef: QryInsertUserRef;

export function qryInsertUser(): QueryPromise<QryInsertUserData, undefined>;
export function qryInsertUser(dc: DataConnect): QueryPromise<QryInsertUserData, undefined>;

