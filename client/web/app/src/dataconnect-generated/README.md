# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `user-connector`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*qryUsers*](#qryusers)
  - [*qryUserDetails*](#qryuserdetails)
- [**Mutations**](#mutations)
  - [*qryAddUser*](#qryadduser)
  - [*qryEditUserDetails*](#qryedituserdetails)
  - [*qryDeleteAllUsers*](#qrydeleteallusers)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `user-connector`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `user-connector` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## qryUsers
You can execute the `qryUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUsers(): QueryPromise<QryUsersData, undefined>;

interface QryUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUsersData, undefined>;
}
export const qryUsersRef: QryUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUsers(dc: DataConnect): QueryPromise<QryUsersData, undefined>;

interface QryUsersRef {
  ...
  (dc: DataConnect): QueryRef<QryUsersData, undefined>;
}
export const qryUsersRef: QryUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUsersRef:
```typescript
const name = qryUsersRef.operationName;
console.log(name);
```

### Variables
The `qryUsers` query has no variables.
### Return Type
Recall that executing the `qryUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUsersData {
  tblUsers: ({
    userID: string;
    email: string;
    firstname?: string | null;
    surname?: string | null;
    dateOfBirth?: DateString | null;
    postcode?: string | null;
    cityResidence?: string | null;
    phoneNumber?: string | null;
    qualifications?: string | null;
    weeklyHourPreference?: number | null;
    dateCreated: TimestampString;
  } & tblUser_Key)[];
}
```
### Using `qryUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUsers } from '@dataconnect/generated';


// Call the `qryUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUsers(dataConnect);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUsers().then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUsersRef } from '@dataconnect/generated';


// Call the `qryUsersRef()` function to get a reference to the query.
const ref = qryUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

## qryUserDetails
You can execute the `qryUserDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserDetails(): QueryPromise<QryUserDetailsData, undefined>;

interface QryUserDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserDetailsData, undefined>;
}
export const qryUserDetailsRef: QryUserDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserDetails(dc: DataConnect): QueryPromise<QryUserDetailsData, undefined>;

interface QryUserDetailsRef {
  ...
  (dc: DataConnect): QueryRef<QryUserDetailsData, undefined>;
}
export const qryUserDetailsRef: QryUserDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserDetailsRef:
```typescript
const name = qryUserDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryUserDetails` query has no variables.
### Return Type
Recall that executing the `qryUserDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUserDetailsData {
  tblUser?: {
    userID: string;
    cityResidence?: string | null;
    dateOfBirth?: DateString | null;
    email: string;
    firstname?: string | null;
    phoneNumber?: string | null;
    postcode?: string | null;
    qualifications?: string | null;
    surname?: string | null;
    weeklyHourPreference?: number | null;
  } & tblUser_Key;
}
```
### Using `qryUserDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserDetails } from '@dataconnect/generated';


// Call the `qryUserDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserDetails();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserDetails(dataConnect);

console.log(data.tblUser);

// Or, you can use the `Promise` API.
qryUserDetails().then((response) => {
  const data = response.data;
  console.log(data.tblUser);
});
```

### Using `qryUserDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserDetailsRef } from '@dataconnect/generated';


// Call the `qryUserDetailsRef()` function to get a reference to the query.
const ref = qryUserDetailsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserDetailsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUser);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `user-connector` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## qryAddUser
You can execute the `qryAddUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryAddUser(vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;

interface QryAddUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
}
export const qryAddUserRef: QryAddUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryAddUser(dc: DataConnect, vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;

interface QryAddUserRef {
  ...
  (dc: DataConnect, vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
}
export const qryAddUserRef: QryAddUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryAddUserRef:
```typescript
const name = qryAddUserRef.operationName;
console.log(name);
```

### Variables
The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryAddUserVariables {
  userID: string;
  email: string;
}
```
### Return Type
Recall that executing the `qryAddUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryAddUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryAddUserData {
  tblUser_insert: tblUser_Key;
}
```
### Using `qryAddUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryAddUser, QryAddUserVariables } from '@dataconnect/generated';

// The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`:
const qryAddUserVars: QryAddUserVariables = {
  userID: ..., 
  email: ..., 
};

// Call the `qryAddUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryAddUser(qryAddUserVars);
// Variables can be defined inline as well.
const { data } = await qryAddUser({ userID: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryAddUser(dataConnect, qryAddUserVars);

console.log(data.tblUser_insert);

// Or, you can use the `Promise` API.
qryAddUser(qryAddUserVars).then((response) => {
  const data = response.data;
  console.log(data.tblUser_insert);
});
```

### Using `qryAddUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryAddUserRef, QryAddUserVariables } from '@dataconnect/generated';

// The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`:
const qryAddUserVars: QryAddUserVariables = {
  userID: ..., 
  email: ..., 
};

// Call the `qryAddUserRef()` function to get a reference to the mutation.
const ref = qryAddUserRef(qryAddUserVars);
// Variables can be defined inline as well.
const ref = qryAddUserRef({ userID: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryAddUserRef(dataConnect, qryAddUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_insert);
});
```

## qryEditUserDetails
You can execute the `qryEditUserDetails` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryEditUserDetails(vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;

interface QryEditUserDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
}
export const qryEditUserDetailsRef: QryEditUserDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryEditUserDetails(dc: DataConnect, vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;

interface QryEditUserDetailsRef {
  ...
  (dc: DataConnect, vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
}
export const qryEditUserDetailsRef: QryEditUserDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryEditUserDetailsRef:
```typescript
const name = qryEditUserDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryEditUserDetailsVariables {
  firstname: string;
  surname: string;
  dateOfBirth: DateString;
  postcode: string;
  cityResidence: string;
  phoneNumber: string;
  qualifications: string;
  weeklyHourPreference: number;
}
```
### Return Type
Recall that executing the `qryEditUserDetails` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryEditUserDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryEditUserDetailsData {
  tblUser_update?: tblUser_Key | null;
}
```
### Using `qryEditUserDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryEditUserDetails, QryEditUserDetailsVariables } from '@dataconnect/generated';

// The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`:
const qryEditUserDetailsVars: QryEditUserDetailsVariables = {
  firstname: ..., 
  surname: ..., 
  dateOfBirth: ..., 
  postcode: ..., 
  cityResidence: ..., 
  phoneNumber: ..., 
  qualifications: ..., 
  weeklyHourPreference: ..., 
};

// Call the `qryEditUserDetails()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryEditUserDetails(qryEditUserDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryEditUserDetails({ firstname: ..., surname: ..., dateOfBirth: ..., postcode: ..., cityResidence: ..., phoneNumber: ..., qualifications: ..., weeklyHourPreference: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryEditUserDetails(dataConnect, qryEditUserDetailsVars);

console.log(data.tblUser_update);

// Or, you can use the `Promise` API.
qryEditUserDetails(qryEditUserDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.tblUser_update);
});
```

### Using `qryEditUserDetails`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryEditUserDetailsRef, QryEditUserDetailsVariables } from '@dataconnect/generated';

// The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`:
const qryEditUserDetailsVars: QryEditUserDetailsVariables = {
  firstname: ..., 
  surname: ..., 
  dateOfBirth: ..., 
  postcode: ..., 
  cityResidence: ..., 
  phoneNumber: ..., 
  qualifications: ..., 
  weeklyHourPreference: ..., 
};

// Call the `qryEditUserDetailsRef()` function to get a reference to the mutation.
const ref = qryEditUserDetailsRef(qryEditUserDetailsVars);
// Variables can be defined inline as well.
const ref = qryEditUserDetailsRef({ firstname: ..., surname: ..., dateOfBirth: ..., postcode: ..., cityResidence: ..., phoneNumber: ..., qualifications: ..., weeklyHourPreference: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryEditUserDetailsRef(dataConnect, qryEditUserDetailsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_update);
});
```

## qryDeleteAllUsers
You can execute the `qryDeleteAllUsers` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteAllUsers(): MutationPromise<QryDeleteAllUsersData, undefined>;

interface QryDeleteAllUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteAllUsersData, undefined>;
}
export const qryDeleteAllUsersRef: QryDeleteAllUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteAllUsers(dc: DataConnect): MutationPromise<QryDeleteAllUsersData, undefined>;

interface QryDeleteAllUsersRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteAllUsersData, undefined>;
}
export const qryDeleteAllUsersRef: QryDeleteAllUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteAllUsersRef:
```typescript
const name = qryDeleteAllUsersRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteAllUsers` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteAllUsers` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteAllUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteAllUsersData {
  tblUser_deleteMany: number;
}
```
### Using `qryDeleteAllUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteAllUsers } from '@dataconnect/generated';


// Call the `qryDeleteAllUsers()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteAllUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteAllUsers(dataConnect);

console.log(data.tblUser_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteAllUsers().then((response) => {
  const data = response.data;
  console.log(data.tblUser_deleteMany);
});
```

### Using `qryDeleteAllUsers`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteAllUsersRef } from '@dataconnect/generated';


// Call the `qryDeleteAllUsersRef()` function to get a reference to the mutation.
const ref = qryDeleteAllUsersRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteAllUsersRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_deleteMany);
});
```

