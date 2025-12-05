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
  - [*qryOrganisations*](#qryorganisations)
  - [*qryOrganisationDetails*](#qryorganisationdetails)
  - [*qryOrganisationEvents*](#qryorganisationevents)
  - [*GetOrganisationsForUser*](#getorganisationsforuser)
  - [*qryUserOrganisation*](#qryuserorganisation)
  - [*qryUserOrganisations*](#qryuserorganisations)
  - [*qryUserOrganisationMembership*](#qryuserorganisationmembership)
  - [*ListOrganisationsAndUsers*](#listorganisationsandusers)
- [**Mutations**](#mutations)
  - [*qryAddUser*](#qryadduser)
  - [*qryEditUserDetails*](#qryedituserdetails)
  - [*qryDeleteAllUsers*](#qrydeleteallusers)
  - [*qryDeleteEvents*](#qrydeleteevents)
  - [*qryDeleteUserOrganisations*](#qrydeleteuserorganisations)
  - [*qryAddOrganisation*](#qryaddorganisation)
  - [*AddOrganisationEvent*](#addorganisationevent)
  - [*mtrAddUserOrganisation*](#mtradduserorganisation)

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

## qryOrganisations
You can execute the `qryOrganisations` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisations(): QueryPromise<QryOrganisationsData, undefined>;

interface QryOrganisationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryOrganisationsData, undefined>;
}
export const qryOrganisationsRef: QryOrganisationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisations(dc: DataConnect): QueryPromise<QryOrganisationsData, undefined>;

interface QryOrganisationsRef {
  ...
  (dc: DataConnect): QueryRef<QryOrganisationsData, undefined>;
}
export const qryOrganisationsRef: QryOrganisationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationsRef:
```typescript
const name = qryOrganisationsRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisations` query has no variables.
### Return Type
Recall that executing the `qryOrganisations` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryOrganisationsData {
  Organisations: ({
    organisationID: UUIDString;
    name: string;
    type: string;
    description: string;
    dateCreated: TimestampString;
  } & tblOrganisation_Key)[];
}
```
### Using `qryOrganisations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisations } from '@dataconnect/generated';


// Call the `qryOrganisations()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisations(dataConnect);

console.log(data.Organisations);

// Or, you can use the `Promise` API.
qryOrganisations().then((response) => {
  const data = response.data;
  console.log(data.Organisations);
});
```

### Using `qryOrganisations`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationsRef } from '@dataconnect/generated';


// Call the `qryOrganisationsRef()` function to get a reference to the query.
const ref = qryOrganisationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Organisations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisations);
});
```

## qryOrganisationDetails
You can execute the `qryOrganisationDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisationDetails(vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;

interface QryOrganisationDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
}
export const qryOrganisationDetailsRef: QryOrganisationDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisationDetails(dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;

interface QryOrganisationDetailsRef {
  ...
  (dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
}
export const qryOrganisationDetailsRef: QryOrganisationDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationDetailsRef:
```typescript
const name = qryOrganisationDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryOrganisationDetailsVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryOrganisationDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryOrganisationDetailsData {
  Organisation?: {
    organisationID: UUIDString;
    dateCreated: TimestampString;
    description: string;
    name: string;
    type: string;
  } & tblOrganisation_Key;
}
```
### Using `qryOrganisationDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationDetails, QryOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`:
const qryOrganisationDetailsVars: QryOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisationDetails(qryOrganisationDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryOrganisationDetails({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisationDetails(dataConnect, qryOrganisationDetailsVars);

console.log(data.Organisation);

// Or, you can use the `Promise` API.
qryOrganisationDetails(qryOrganisationDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.Organisation);
});
```

### Using `qryOrganisationDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationDetailsRef, QryOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`:
const qryOrganisationDetailsVars: QryOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationDetailsRef()` function to get a reference to the query.
const ref = qryOrganisationDetailsRef(qryOrganisationDetailsVars);
// Variables can be defined inline as well.
const ref = qryOrganisationDetailsRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationDetailsRef(dataConnect, qryOrganisationDetailsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Organisation);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisation);
});
```

## qryOrganisationEvents
You can execute the `qryOrganisationEvents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisationEvents(vars?: QryOrganisationEventsVariables): QueryPromise<QryOrganisationEventsData, QryOrganisationEventsVariables>;

interface QryOrganisationEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: QryOrganisationEventsVariables): QueryRef<QryOrganisationEventsData, QryOrganisationEventsVariables>;
}
export const qryOrganisationEventsRef: QryOrganisationEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisationEvents(dc: DataConnect, vars?: QryOrganisationEventsVariables): QueryPromise<QryOrganisationEventsData, QryOrganisationEventsVariables>;

interface QryOrganisationEventsRef {
  ...
  (dc: DataConnect, vars?: QryOrganisationEventsVariables): QueryRef<QryOrganisationEventsData, QryOrganisationEventsVariables>;
}
export const qryOrganisationEventsRef: QryOrganisationEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationEventsRef:
```typescript
const name = qryOrganisationEventsRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisationEvents` query has an optional argument of type `QryOrganisationEventsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryOrganisationEventsVariables {
  organisationID?: UUIDString | null;
}
```
### Return Type
Recall that executing the `qryOrganisationEvents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryOrganisationEventsData {
  Events: ({
    eventID: UUIDString;
    title: string;
    type: string;
    startTime: TimestampString;
    endTime: TimestampString;
    description: string;
    locationAddress: string;
  } & tblEvent_Key)[];
}
```
### Using `qryOrganisationEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEvents, QryOrganisationEventsVariables } from '@dataconnect/generated';

// The `qryOrganisationEvents` query has an optional argument of type `QryOrganisationEventsVariables`:
const qryOrganisationEventsVars: QryOrganisationEventsVariables = {
  organisationID: ..., // optional
};

// Call the `qryOrganisationEvents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisationEvents(qryOrganisationEventsVars);
// Variables can be defined inline as well.
const { data } = await qryOrganisationEvents({ organisationID: ..., });
// Since all variables are optional for this query, you can omit the `QryOrganisationEventsVariables` argument.
const { data } = await qryOrganisationEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisationEvents(dataConnect, qryOrganisationEventsVars);

console.log(data.Events);

// Or, you can use the `Promise` API.
qryOrganisationEvents(qryOrganisationEventsVars).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

### Using `qryOrganisationEvents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEventsRef, QryOrganisationEventsVariables } from '@dataconnect/generated';

// The `qryOrganisationEvents` query has an optional argument of type `QryOrganisationEventsVariables`:
const qryOrganisationEventsVars: QryOrganisationEventsVariables = {
  organisationID: ..., // optional
};

// Call the `qryOrganisationEventsRef()` function to get a reference to the query.
const ref = qryOrganisationEventsRef(qryOrganisationEventsVars);
// Variables can be defined inline as well.
const ref = qryOrganisationEventsRef({ organisationID: ..., });
// Since all variables are optional for this query, you can omit the `QryOrganisationEventsVariables` argument.
const ref = qryOrganisationEventsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationEventsRef(dataConnect, qryOrganisationEventsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

## GetOrganisationsForUser
You can execute the `GetOrganisationsForUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrganisationsForUser(vars: GetOrganisationsForUserVariables): QueryPromise<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;

interface GetOrganisationsForUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganisationsForUserVariables): QueryRef<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;
}
export const getOrganisationsForUserRef: GetOrganisationsForUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganisationsForUser(dc: DataConnect, vars: GetOrganisationsForUserVariables): QueryPromise<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;

interface GetOrganisationsForUserRef {
  ...
  (dc: DataConnect, vars: GetOrganisationsForUserVariables): QueryRef<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;
}
export const getOrganisationsForUserRef: GetOrganisationsForUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganisationsForUserRef:
```typescript
const name = getOrganisationsForUserRef.operationName;
console.log(name);
```

### Variables
The `GetOrganisationsForUser` query requires an argument of type `GetOrganisationsForUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganisationsForUserVariables {
  userID: string;
}
```
### Return Type
Recall that executing the `GetOrganisationsForUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganisationsForUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganisationsForUserData {
  tblUsers: ({
    email: string;
    dateCreated: TimestampString;
    UserOrganisations_on_userID: ({
      preferredWeeklyHours: number;
      organisationID: {
        name: string;
        type: string;
        dateCreated: TimestampString;
      };
    })[];
  })[];
}
```
### Using `GetOrganisationsForUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganisationsForUser, GetOrganisationsForUserVariables } from '@dataconnect/generated';

// The `GetOrganisationsForUser` query requires an argument of type `GetOrganisationsForUserVariables`:
const getOrganisationsForUserVars: GetOrganisationsForUserVariables = {
  userID: ..., 
};

// Call the `getOrganisationsForUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganisationsForUser(getOrganisationsForUserVars);
// Variables can be defined inline as well.
const { data } = await getOrganisationsForUser({ userID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganisationsForUser(dataConnect, getOrganisationsForUserVars);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
getOrganisationsForUser(getOrganisationsForUserVars).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `GetOrganisationsForUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganisationsForUserRef, GetOrganisationsForUserVariables } from '@dataconnect/generated';

// The `GetOrganisationsForUser` query requires an argument of type `GetOrganisationsForUserVariables`:
const getOrganisationsForUserVars: GetOrganisationsForUserVariables = {
  userID: ..., 
};

// Call the `getOrganisationsForUserRef()` function to get a reference to the query.
const ref = getOrganisationsForUserRef(getOrganisationsForUserVars);
// Variables can be defined inline as well.
const ref = getOrganisationsForUserRef({ userID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganisationsForUserRef(dataConnect, getOrganisationsForUserVars);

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

## qryUserOrganisation
You can execute the `qryUserOrganisation` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisation(vars: QryUserOrganisationVariables): QueryPromise<QryUserOrganisationData, QryUserOrganisationVariables>;

interface QryUserOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationVariables): QueryRef<QryUserOrganisationData, QryUserOrganisationVariables>;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisation(dc: DataConnect, vars: QryUserOrganisationVariables): QueryPromise<QryUserOrganisationData, QryUserOrganisationVariables>;

interface QryUserOrganisationRef {
  ...
  (dc: DataConnect, vars: QryUserOrganisationVariables): QueryRef<QryUserOrganisationData, QryUserOrganisationVariables>;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationRef:
```typescript
const name = qryUserOrganisationRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisation` query requires an argument of type `QryUserOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryUserOrganisationVariables {
  userID: string;
}
```
### Return Type
Recall that executing the `qryUserOrganisation` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUserOrganisationData {
  tblUsers: ({
    email: string;
    dateCreated: TimestampString;
    UserOrganisations_on_userID: ({
      preferredWeeklyHours: number;
      organisationID: {
        name: string;
        type: string;
        dateCreated: TimestampString;
      };
    })[];
  })[];
}
```
### Using `qryUserOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisation, QryUserOrganisationVariables } from '@dataconnect/generated';

// The `qryUserOrganisation` query requires an argument of type `QryUserOrganisationVariables`:
const qryUserOrganisationVars: QryUserOrganisationVariables = {
  userID: ..., 
};

// Call the `qryUserOrganisation()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisation(qryUserOrganisationVars);
// Variables can be defined inline as well.
const { data } = await qryUserOrganisation({ userID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisation(dataConnect, qryUserOrganisationVars);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUserOrganisation(qryUserOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUserOrganisation`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationRef, QryUserOrganisationVariables } from '@dataconnect/generated';

// The `qryUserOrganisation` query requires an argument of type `QryUserOrganisationVariables`:
const qryUserOrganisationVars: QryUserOrganisationVariables = {
  userID: ..., 
};

// Call the `qryUserOrganisationRef()` function to get a reference to the query.
const ref = qryUserOrganisationRef(qryUserOrganisationVars);
// Variables can be defined inline as well.
const ref = qryUserOrganisationRef({ userID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationRef(dataConnect, qryUserOrganisationVars);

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

## qryUserOrganisations
You can execute the `qryUserOrganisations` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisations(): QueryPromise<QryUserOrganisationsData, undefined>;

interface QryUserOrganisationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationsData, undefined>;
}
export const qryUserOrganisationsRef: QryUserOrganisationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisations(dc: DataConnect): QueryPromise<QryUserOrganisationsData, undefined>;

interface QryUserOrganisationsRef {
  ...
  (dc: DataConnect): QueryRef<QryUserOrganisationsData, undefined>;
}
export const qryUserOrganisationsRef: QryUserOrganisationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationsRef:
```typescript
const name = qryUserOrganisationsRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisations` query has no variables.
### Return Type
Recall that executing the `qryUserOrganisations` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUserOrganisationsData {
  UserOrganisations: ({
    preferredWeeklyDays: string;
  })[];
}
```
### Using `qryUserOrganisations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisations } from '@dataconnect/generated';


// Call the `qryUserOrganisations()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisations(dataConnect);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
qryUserOrganisations().then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
});
```

### Using `qryUserOrganisations`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationsRef } from '@dataconnect/generated';


// Call the `qryUserOrganisationsRef()` function to get a reference to the query.
const ref = qryUserOrganisationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
});
```

## qryUserOrganisationMembership
You can execute the `qryUserOrganisationMembership` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisationMembership(vars: QryUserOrganisationMembershipVariables): QueryPromise<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;

interface QryUserOrganisationMembershipRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationMembershipVariables): QueryRef<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;
}
export const qryUserOrganisationMembershipRef: QryUserOrganisationMembershipRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisationMembership(dc: DataConnect, vars: QryUserOrganisationMembershipVariables): QueryPromise<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;

interface QryUserOrganisationMembershipRef {
  ...
  (dc: DataConnect, vars: QryUserOrganisationMembershipVariables): QueryRef<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;
}
export const qryUserOrganisationMembershipRef: QryUserOrganisationMembershipRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationMembershipRef:
```typescript
const name = qryUserOrganisationMembershipRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisationMembership` query requires an argument of type `QryUserOrganisationMembershipVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryUserOrganisationMembershipVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryUserOrganisationMembership` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationMembershipData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUserOrganisationMembershipData {
  UserOrganisations: ({
    userID: {
      userID: string;
      email: string;
    } & tblUser_Key;
      organisationID: {
        organisationID: UUIDString;
        name: string;
      } & tblOrganisation_Key;
        preferredWeeklyHours: number;
        preferredWeeklyDays: string;
  })[];
}
```
### Using `qryUserOrganisationMembership`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationMembership, QryUserOrganisationMembershipVariables } from '@dataconnect/generated';

// The `qryUserOrganisationMembership` query requires an argument of type `QryUserOrganisationMembershipVariables`:
const qryUserOrganisationMembershipVars: QryUserOrganisationMembershipVariables = {
  organisationID: ..., 
};

// Call the `qryUserOrganisationMembership()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisationMembership(qryUserOrganisationMembershipVars);
// Variables can be defined inline as well.
const { data } = await qryUserOrganisationMembership({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisationMembership(dataConnect, qryUserOrganisationMembershipVars);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
qryUserOrganisationMembership(qryUserOrganisationMembershipVars).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
});
```

### Using `qryUserOrganisationMembership`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationMembershipRef, QryUserOrganisationMembershipVariables } from '@dataconnect/generated';

// The `qryUserOrganisationMembership` query requires an argument of type `QryUserOrganisationMembershipVariables`:
const qryUserOrganisationMembershipVars: QryUserOrganisationMembershipVariables = {
  organisationID: ..., 
};

// Call the `qryUserOrganisationMembershipRef()` function to get a reference to the query.
const ref = qryUserOrganisationMembershipRef(qryUserOrganisationMembershipVars);
// Variables can be defined inline as well.
const ref = qryUserOrganisationMembershipRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationMembershipRef(dataConnect, qryUserOrganisationMembershipVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
});
```

## ListOrganisationsAndUsers
You can execute the `ListOrganisationsAndUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listOrganisationsAndUsers(): QueryPromise<ListOrganisationsAndUsersData, undefined>;

interface ListOrganisationsAndUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListOrganisationsAndUsersData, undefined>;
}
export const listOrganisationsAndUsersRef: ListOrganisationsAndUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listOrganisationsAndUsers(dc: DataConnect): QueryPromise<ListOrganisationsAndUsersData, undefined>;

interface ListOrganisationsAndUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListOrganisationsAndUsersData, undefined>;
}
export const listOrganisationsAndUsersRef: ListOrganisationsAndUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listOrganisationsAndUsersRef:
```typescript
const name = listOrganisationsAndUsersRef.operationName;
console.log(name);
```

### Variables
The `ListOrganisationsAndUsers` query has no variables.
### Return Type
Recall that executing the `ListOrganisationsAndUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListOrganisationsAndUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListOrganisationsAndUsersData {
  UserOrganisations: ({
    organisationID: {
      name: string;
      type: string;
    };
      userID: {
        dateCreated: TimestampString;
      };
  })[];
}
```
### Using `ListOrganisationsAndUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listOrganisationsAndUsers } from '@dataconnect/generated';


// Call the `listOrganisationsAndUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listOrganisationsAndUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listOrganisationsAndUsers(dataConnect);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
listOrganisationsAndUsers().then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
});
```

### Using `ListOrganisationsAndUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listOrganisationsAndUsersRef } from '@dataconnect/generated';


// Call the `listOrganisationsAndUsersRef()` function to get a reference to the query.
const ref = listOrganisationsAndUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listOrganisationsAndUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.UserOrganisations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisations);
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

## qryDeleteEvents
You can execute the `qryDeleteEvents` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteEvents(): MutationPromise<QryDeleteEventsData, undefined>;

interface QryDeleteEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteEventsData, undefined>;
}
export const qryDeleteEventsRef: QryDeleteEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteEvents(dc: DataConnect): MutationPromise<QryDeleteEventsData, undefined>;

interface QryDeleteEventsRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteEventsData, undefined>;
}
export const qryDeleteEventsRef: QryDeleteEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteEventsRef:
```typescript
const name = qryDeleteEventsRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteEvents` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteEvents` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteEventsData {
  Event_deleteMany: number;
}
```
### Using `qryDeleteEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteEvents } from '@dataconnect/generated';


// Call the `qryDeleteEvents()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteEvents(dataConnect);

console.log(data.Event_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteEvents().then((response) => {
  const data = response.data;
  console.log(data.Event_deleteMany);
});
```

### Using `qryDeleteEvents`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteEventsRef } from '@dataconnect/generated';


// Call the `qryDeleteEventsRef()` function to get a reference to the mutation.
const ref = qryDeleteEventsRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteEventsRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Event_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Event_deleteMany);
});
```

## qryDeleteUserOrganisations
You can execute the `qryDeleteUserOrganisations` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteUserOrganisations(): MutationPromise<QryDeleteUserOrganisationsData, undefined>;

interface QryDeleteUserOrganisationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteUserOrganisationsData, undefined>;
}
export const qryDeleteUserOrganisationsRef: QryDeleteUserOrganisationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteUserOrganisations(dc: DataConnect): MutationPromise<QryDeleteUserOrganisationsData, undefined>;

interface QryDeleteUserOrganisationsRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteUserOrganisationsData, undefined>;
}
export const qryDeleteUserOrganisationsRef: QryDeleteUserOrganisationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteUserOrganisationsRef:
```typescript
const name = qryDeleteUserOrganisationsRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteUserOrganisations` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteUserOrganisations` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteUserOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteUserOrganisationsData {
  UserOrganisation_deleteMany: number;
}
```
### Using `qryDeleteUserOrganisations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteUserOrganisations } from '@dataconnect/generated';


// Call the `qryDeleteUserOrganisations()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteUserOrganisations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteUserOrganisations(dataConnect);

console.log(data.UserOrganisation_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteUserOrganisations().then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_deleteMany);
});
```

### Using `qryDeleteUserOrganisations`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteUserOrganisationsRef } from '@dataconnect/generated';


// Call the `qryDeleteUserOrganisationsRef()` function to get a reference to the mutation.
const ref = qryDeleteUserOrganisationsRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteUserOrganisationsRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.UserOrganisation_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_deleteMany);
});
```

## qryAddOrganisation
You can execute the `qryAddOrganisation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryAddOrganisation(vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;

interface QryAddOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
}
export const qryAddOrganisationRef: QryAddOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryAddOrganisation(dc: DataConnect, vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;

interface QryAddOrganisationRef {
  ...
  (dc: DataConnect, vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
}
export const qryAddOrganisationRef: QryAddOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryAddOrganisationRef:
```typescript
const name = qryAddOrganisationRef.operationName;
console.log(name);
```

### Variables
The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryAddOrganisationVariables {
  name: string;
  type: string;
  description: string;
}
```
### Return Type
Recall that executing the `qryAddOrganisation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryAddOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryAddOrganisationData {
  Organisation_insert: tblOrganisation_Key;
}
```
### Using `qryAddOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryAddOrganisation, QryAddOrganisationVariables } from '@dataconnect/generated';

// The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`:
const qryAddOrganisationVars: QryAddOrganisationVariables = {
  name: ..., 
  type: ..., 
  description: ..., 
};

// Call the `qryAddOrganisation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryAddOrganisation(qryAddOrganisationVars);
// Variables can be defined inline as well.
const { data } = await qryAddOrganisation({ name: ..., type: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryAddOrganisation(dataConnect, qryAddOrganisationVars);

console.log(data.Organisation_insert);

// Or, you can use the `Promise` API.
qryAddOrganisation(qryAddOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.Organisation_insert);
});
```

### Using `qryAddOrganisation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryAddOrganisationRef, QryAddOrganisationVariables } from '@dataconnect/generated';

// The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`:
const qryAddOrganisationVars: QryAddOrganisationVariables = {
  name: ..., 
  type: ..., 
  description: ..., 
};

// Call the `qryAddOrganisationRef()` function to get a reference to the mutation.
const ref = qryAddOrganisationRef(qryAddOrganisationVars);
// Variables can be defined inline as well.
const ref = qryAddOrganisationRef({ name: ..., type: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryAddOrganisationRef(dataConnect, qryAddOrganisationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Organisation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisation_insert);
});
```

## AddOrganisationEvent
You can execute the `AddOrganisationEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addOrganisationEvent(vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;

interface AddOrganisationEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
}
export const addOrganisationEventRef: AddOrganisationEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addOrganisationEvent(dc: DataConnect, vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;

interface AddOrganisationEventRef {
  ...
  (dc: DataConnect, vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
}
export const addOrganisationEventRef: AddOrganisationEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addOrganisationEventRef:
```typescript
const name = addOrganisationEventRef.operationName;
console.log(name);
```

### Variables
The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddOrganisationEventVariables {
  title: string;
  type: string;
  startTime: TimestampString;
  endTime: TimestampString;
  description: string;
  locationAddress: string;
  organisationID?: UUIDString | null;
}
```
### Return Type
Recall that executing the `AddOrganisationEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddOrganisationEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddOrganisationEventData {
  Event_insert: tblEvent_Key;
}
```
### Using `AddOrganisationEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addOrganisationEvent, AddOrganisationEventVariables } from '@dataconnect/generated';

// The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`:
const addOrganisationEventVars: AddOrganisationEventVariables = {
  title: ..., 
  type: ..., 
  startTime: ..., 
  endTime: ..., 
  description: ..., 
  locationAddress: ..., 
  organisationID: ..., // optional
};

// Call the `addOrganisationEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addOrganisationEvent(addOrganisationEventVars);
// Variables can be defined inline as well.
const { data } = await addOrganisationEvent({ title: ..., type: ..., startTime: ..., endTime: ..., description: ..., locationAddress: ..., organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addOrganisationEvent(dataConnect, addOrganisationEventVars);

console.log(data.Event_insert);

// Or, you can use the `Promise` API.
addOrganisationEvent(addOrganisationEventVars).then((response) => {
  const data = response.data;
  console.log(data.Event_insert);
});
```

### Using `AddOrganisationEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addOrganisationEventRef, AddOrganisationEventVariables } from '@dataconnect/generated';

// The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`:
const addOrganisationEventVars: AddOrganisationEventVariables = {
  title: ..., 
  type: ..., 
  startTime: ..., 
  endTime: ..., 
  description: ..., 
  locationAddress: ..., 
  organisationID: ..., // optional
};

// Call the `addOrganisationEventRef()` function to get a reference to the mutation.
const ref = addOrganisationEventRef(addOrganisationEventVars);
// Variables can be defined inline as well.
const ref = addOrganisationEventRef({ title: ..., type: ..., startTime: ..., endTime: ..., description: ..., locationAddress: ..., organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addOrganisationEventRef(dataConnect, addOrganisationEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Event_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Event_insert);
});
```

## mtrAddUserOrganisation
You can execute the `mtrAddUserOrganisation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
mtrAddUserOrganisation(vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;

interface MtrAddUserOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
}
export const mtrAddUserOrganisationRef: MtrAddUserOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
mtrAddUserOrganisation(dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;

interface MtrAddUserOrganisationRef {
  ...
  (dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
}
export const mtrAddUserOrganisationRef: MtrAddUserOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the mtrAddUserOrganisationRef:
```typescript
const name = mtrAddUserOrganisationRef.operationName;
console.log(name);
```

### Variables
The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MtrAddUserOrganisationVariables {
  organisationID?: UUIDString | null;
  preferredWeeklyHours?: number | null;
  preferredWeeklyDays: string;
}
```
### Return Type
Recall that executing the `mtrAddUserOrganisation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MtrAddUserOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MtrAddUserOrganisationData {
  UserOrganisation_insert: tblUserOrganisation_Key;
}
```
### Using `mtrAddUserOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserOrganisation, MtrAddUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`:
const mtrAddUserOrganisationVars: MtrAddUserOrganisationVariables = {
  organisationID: ..., // optional
  preferredWeeklyHours: ..., // optional
  preferredWeeklyDays: ..., 
};

// Call the `mtrAddUserOrganisation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await mtrAddUserOrganisation(mtrAddUserOrganisationVars);
// Variables can be defined inline as well.
const { data } = await mtrAddUserOrganisation({ organisationID: ..., preferredWeeklyHours: ..., preferredWeeklyDays: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await mtrAddUserOrganisation(dataConnect, mtrAddUserOrganisationVars);

console.log(data.UserOrganisation_insert);

// Or, you can use the `Promise` API.
mtrAddUserOrganisation(mtrAddUserOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_insert);
});
```

### Using `mtrAddUserOrganisation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserOrganisationRef, MtrAddUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`:
const mtrAddUserOrganisationVars: MtrAddUserOrganisationVariables = {
  organisationID: ..., // optional
  preferredWeeklyHours: ..., // optional
  preferredWeeklyDays: ..., 
};

// Call the `mtrAddUserOrganisationRef()` function to get a reference to the mutation.
const ref = mtrAddUserOrganisationRef(mtrAddUserOrganisationVars);
// Variables can be defined inline as well.
const ref = mtrAddUserOrganisationRef({ organisationID: ..., preferredWeeklyHours: ..., preferredWeeklyDays: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = mtrAddUserOrganisationRef(dataConnect, mtrAddUserOrganisationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.UserOrganisation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_insert);
});
```

