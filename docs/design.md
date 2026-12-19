\# Umoja Community – Core Design Document



\## 1. User Stories



1\. As a user, I want to create an account so that I can participate in Umoja Community.

2\. As a member, I want to join a community so that I can connect with other people.

3\. As a member, I want to view community details so that I understand its purpose.

4\. As a member, I want to search for communities by name so that I can find communities easily.

5\. As a community admin, I want to manage community information so that details remain accurate.

6\. As a platform admin, I want to manage users and communities so that the platform operates properly.



\## 2. Roles



\### Platform-Level Roles



\*\*Admin\*\*

\- Manages the platform.

\- Oversees users and communities.

\- Monitors platform activities.



\*\*Member\*\*

\- Creates and manages a profile.

\- Searches for communities.

\- Joins and participates in communities.



\### Community-Level Roles



\*\*Community Admin\*\*

\- Manages an individual community.

\- Updates community information.

\- Manages community members.



\*\*Community Member\*\*

\- Views community information.

\- Participates in community activities.

\- Connects with other members.



\## 3. Entities



The Community Core consists of five main entities.



\### 3.1 User

\- id

\- email

\- password

\- displayName

\- role

\- location

\- profileBio



\### 3.2 Community

\- id

\- name

\- description

\- type

\- createdAt



\### 3.3 Membership

\- id

\- userId

\- communityId

\- role

\- joinedAt



\### 3.4 Notification

\- id

\- userId

\- message

\- isRead

\- createdAt



\### 3.5 AuditLog

\- id

\- actorId

\- action

\- target

\- timestamp



\### Entity Relationships



\- A user can belong to many communities.

\- A community can have many users.

\- Membership connects users and communities.

\- A user can receive multiple notifications.

\- A user can generate multiple audit logs.



\## 4. API



All API endpoints use the global `/api` prefix.



| HTTP Method | Endpoint | Description |

|---|---|---|

| GET | /api/communities | Retrieve all communities |

| GET | /api/communities?search=umoja | Search communities by name |

| GET | /api/communities/:id | Retrieve a community by ID |

| POST | /api/communities | Create a new community |



\### API Behaviour



\- GET retrieves community information.

\- POST creates a new community.

\- The search parameter filters communities by name.

\- A successful GET request returns HTTP 200.

\- A successful POST request returns HTTP 201.

\- A community that does not exist returns HTTP 404.



\### Storage Strategy



The Communities Service initially stores communities in an in-memory array.



Data is lost whenever the server restarts. This is acceptable for the current development phase.



In the next phase, MongoDB will replace the in-memory array. The controller will continue communicating with the service through the same methods, so the controller will not need to change.

