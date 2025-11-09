import { ConnectorConfig, DataConnect, QueryRef, QueryPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface GetUsersData {
  userss: ({
    userid: string;
    name: string;
    email: string;
  } & Users_Key)[];
}

export interface QryInsertUserData {
  userss: ({
    name: string;
    email: string;
  })[];
}

export interface Users_Key {
  userid: string;
  __typename?: 'Users_Key';
}

interface GetUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUsersData, undefined>;
  operationName: string;
}
export const getUsersRef: GetUsersRef;

export function getUsers(): QueryPromise<GetUsersData, undefined>;
export function getUsers(dc: DataConnect): QueryPromise<GetUsersData, undefined>;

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

