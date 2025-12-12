# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { qryAddUser, qryEditUserDetails, qryDeleteAllUsers, qryDeleteEvents, qryDeleteUserOrganisations, mtrDeleteEventUser, mtrDeleteUserOrganisation, qryAddOrganisation, addOrganisationEvent, mtrAddUserOrganisation } from '@dataconnect/generated';


// Operation qryAddUser:  For variables, look at type QryAddUserVars in ../index.d.ts
const { data } = await QryAddUser(dataConnect, qryAddUserVars);

// Operation qryEditUserDetails:  For variables, look at type QryEditUserDetailsVars in ../index.d.ts
const { data } = await QryEditUserDetails(dataConnect, qryEditUserDetailsVars);

// Operation qryDeleteAllUsers: 
const { data } = await QryDeleteAllUsers(dataConnect);

// Operation qryDeleteEvents: 
const { data } = await QryDeleteEvents(dataConnect);

// Operation qryDeleteUserOrganisations: 
const { data } = await QryDeleteUserOrganisations(dataConnect);

// Operation mtrDeleteEventUser:  For variables, look at type MtrDeleteEventUserVars in ../index.d.ts
const { data } = await MtrDeleteEventUser(dataConnect, mtrDeleteEventUserVars);

// Operation mtrDeleteUserOrganisation:  For variables, look at type MtrDeleteUserOrganisationVars in ../index.d.ts
const { data } = await MtrDeleteUserOrganisation(dataConnect, mtrDeleteUserOrganisationVars);

// Operation qryAddOrganisation:  For variables, look at type QryAddOrganisationVars in ../index.d.ts
const { data } = await QryAddOrganisation(dataConnect, qryAddOrganisationVars);

// Operation AddOrganisationEvent:  For variables, look at type AddOrganisationEventVars in ../index.d.ts
const { data } = await AddOrganisationEvent(dataConnect, addOrganisationEventVars);

// Operation mtrAddUserOrganisation:  For variables, look at type MtrAddUserOrganisationVars in ../index.d.ts
const { data } = await MtrAddUserOrganisation(dataConnect, mtrAddUserOrganisationVars);


```