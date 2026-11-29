# 24CSE0318 System Design — Study Material Practice MCQ Answer Bank

Verified correct answers captured directly from Testpad feedback.

---
### Q60 — Vertical Scaling
**Question:** Vertical Scaling Which is a drawback of vertical scaling?

- Easy hardware upgrades
- **[CORRECT]** Expensive beyond a point
- Better fault tolerance
- High latency reduction

**Answer:** Expensive beyond a point

---
### Q61 — Vertical Scaling
**Question:** Vertical Scaling Which of the following scenarios best represents vertical scaling?

- Migrating app to AWS cluster
- **[CORRECT]** Adding more RAM to a single DB server
- Splitting DB by region
- Using CDN edge servers

**Answer:** Adding more RAM to a single DB server

---
### Q62 — Vertical Scaling
**Question:** Vertical Scaling Which is an example of vertical scaling?

- Adding more application servers
- Adding a load balancer
- **[CORRECT]** Upgrading CPU from 8-core to 16-core
- Sharding a database

**Answer:** Upgrading CPU from 8-core to 16-core

---
### Q63 — Vertical Scaling
**Question:** Vertical Scaling What is the main drawback of vertical scaling?

- High complexity
- **[CORRECT]** Single point of failure
- Requires data sharding
- Difficult to implement caching

**Answer:** Single point of failure

---
### Q64 — Vertical Scaling
**Question:** Vertical Scaling In vertical scaling, adding more CPUs and RAM to a single server can:

- Increase fault tolerance
- Reduce the single point of failure
- **[CORRECT]** Eventually hit hardware limits
- Automatically distribute traffic

**Answer:** Eventually hit hardware limits

---
### Q69 — Scalability
**Question:** Scalability Which is true about horizontal scaling in cloud computing?

- It requires upgrading the current server.
- It involves adding more resources to an existing server.
- **[CORRECT]** It involves adding additional servers to handle increased load.
- It reduces the need for load balancing.

**Answer:** It involves adding additional servers to handle increased load.

---
### Q70 — Scalability
**Question:** Scalability Vertical scaling in systems means?

- **[CORRECT]** Adding powerful resources to a single node
- Adding multiple nodes
- Distributing data across regions
- Sharding databases

**Answer:** Adding powerful resources to a single node

---
### Q71 — Scalability
**Question:** Scalability Horizontal scaling refers to?

- Adding more CPUs to existing system
- Adding more memory only
- **[CORRECT]** Adding more machines/servers to distribute workload
- Improving software maintainability

**Answer:** Adding more machines/servers to distribute workload

---
### Q72 — Scalability
**Question:** Scalability Which design characteristic is essential for ensuring scalability and managing high traffic loads in cloud-based systems?

- Availability
- Fault Tolerance
- **[CORRECT]** Elasticity
- Durability

**Answer:** Elasticity

---
### Q73 — Scalability Techniques
**Question:** Scalability Techniques What is the primary benefit of horizontal scaling?

- It requires no changes to the infrastructure.
- **[CORRECT]** It can handle more requests by adding additional servers.
- It improves single-server performance.
- It reduces the need for data replication.

**Answer:** It can handle more requests by adding additional servers.

---
### Q74 — Scalability Techniques
**Question:** Scalability Techniques What does vertical scaling involve in system design?

- Adding more servers to a system
- **[CORRECT]** Upgrading the resources (CPU, RAM, etc.) of an existing server
- Distributing the load across multiple data centers
- Using cloud-based resources to scale dynamically

**Answer:** Upgrading the resources (CPU, RAM, etc.) of an existing server

---
### Q77 — Schema
**Question:** Schema Which of the following is not a type of schema?

- Conceptual schema
- Logical schema
- Physical schema
- **[CORRECT]** Algorithmic schema

**Answer:** Algorithmic schema

---
### Q78 — Schema Changes
**Question:** Schema Changes Which of the following is most impacted when schema changes frequently?

- **[CORRECT]** Relational Databases
- NoSQL Databases
- Key-Value Stores
- Columnar Databases

**Answer:** Relational Databases

---
### Q80 — Schema Evolution
**Question:** Schema Evolution Which system design approach best supports frequent schema evolution?

- Relational DB
- **[CORRECT]** Document-based NoSQL
- Columnar DB
- Hierarchical DB

**Answer:** Document-based NoSQL

---
### Q82 — Schemas
**Question:** Schemas Which is NOT a type of database schema?

- Logical
- Conceptual
- **[CORRECT]** Technical
- Physical

**Answer:** Technical

---
### Q84 — Sharding
**Question:** Sharding Which is true about sharding?

- Replicates data across servers
- **[CORRECT]** Splits data horizontally across servers
- Stores backup data only
- Is always cheaper than replication

**Answer:** Splits data horizontally across servers

---
### Q85 — Sharding
**Question:** Sharding Which storage strategy is used in sharding?

- Vertical partitioning
- **[CORRECT]** Horizontal partitioning
- Mirroring
- Replication

**Answer:** Horizontal partitioning

---
### Q86 — Sharding
**Question:** Sharding How does sharding improve performance in large-scale databases?

- By storing all data in a single node
- **[CORRECT]** By splitting large tables across multiple servers, reducing load on any single server
- By enforcing strong consistency
- By compressing data into smaller files

**Answer:** By splitting large tables across multiple servers, reducing load on any single server

---
### Q90 — Sharding Strategies
**Question:** Sharding Strategies Which of the following is NOT a database sharding strategy?

- Range-based sharding
- Hash-based sharding
- Round-robin sharding
- **[CORRECT]** Cache eviction

**Answer:** Cache eviction

---
### Q92 — SQL
**Question:** SQL Which SQL command is DDL?

- SELECT
- INSERT
- **[CORRECT]** CREATE TABLE
- GRANT

**Answer:** CREATE TABLE

---
### Q93 — SQL
**Question:** SQL Correlated subquery differs from nested query because:

- Independent of outer query
- **[CORRECT]** References outer query
- Cannot return values
- Only DML commands used

**Answer:** References outer query

---
### Q94 — SQL
**Question:** SQL Nested query vs correlated query difference?

- **[CORRECT]** Correlated query depends on outer query
- Both independent
- Nested query never returns data
- Correlated query not SQL

**Answer:** Correlated query depends on outer query

---
### Q98 — SQL Backup
**Question:** SQL Backup Which SQL command combination creates a backup table?

- **[CORRECT]** CREATE TABLE … SELECT
- BACKUP TABLE …
- COPY … TABLE
- INSERT INTO … TABLE

**Answer:** CREATE TABLE … SELECT

---
### Q100 — SQL Queries
**Question:** SQL Queries A user executes: SELECT name FROM Students WHERE age > (SELECT AVG(age) FROM Students); This is an example of:

- Simple Query
- **[CORRECT]** Nested Query
- Correlated Query
- TCL Query

**Answer:** Nested Query

---
### Q101 — SQL Queries
**Question:** SQL Queries Which SQL query finds employees earning more than the average salary of their department?

- **[CORRECT]** Correlated subquery
- Nested subquery
- Simple join
- TCL command

**Answer:** Correlated subquery

---
### Q104 — SQL Queries
**Question:** SQL Queries Nested queries in SQL are?

- **[CORRECT]** Queries within another query
- Recursive indexes
- Transaction backups
- Data partitioning

**Answer:** Queries within another query

---
### Q105 — SQL Queries
**Question:** SQL Queries A correlated subquery executes?

- **[CORRECT]** Once for every outer query row
- Only once globally
- Never depends on outer query
- As a transaction log

**Answer:** Once for every outer query row

---
### Q106 — SQL vs NoSQL
**Question:** SQL vs NoSQL Which property differentiates SQL from NoSQL?

- Schema-less design
- **[CORRECT]** Joins support
- Horizontal scaling only
- Eventual consistency only

**Answer:** Joins support

---
### Q108 — Super Key
**Question:** Super Key Which of the following is a super key?

- Roll_No
- Roll_No + Name
- Email
- **[CORRECT]** Any set of attributes that uniquely identifies a row

**Answer:** Any set of attributes that uniquely identifies a row

---
### Q109 — Super Key
**Question:** Super Key Which key uniquely identifies each tuple but is not always minimal?

- Candidate Key
- Primary Key
- Foreign Key
- **[CORRECT]** Super Key

**Answer:** Super Key

---
### Q112 — Surrogate Keys
**Question:** Surrogate Keys Which of the following is an example of a surrogate key?

- Roll number of student
- Social security number
- **[CORRECT]** Employee ID auto-generated
- Passport number

**Answer:** Employee ID auto-generated

---
### Q114 — System Architectures
**Question:** System Architectures Monolithic architecture is suitable when:

- High modularity required
- **[CORRECT]** Small, tightly-coupled application
- Multiple teams deploy independently
- System needs horizontal scaling per module

**Answer:** Small, tightly-coupled application

---
### Q115 — System Architectures
**Question:** System Architectures In layered architecture, the presentation layer handles:

- Business logic
- Data storage
- **[CORRECT]** User interface
- Database indexing

**Answer:** User interface

---
### Q116 — System Architectures
**Question:** System Architectures Event-driven architecture mainly improves:

- Tight coupling
- **[CORRECT]** Loose coupling and responsiveness
- Monolithic deployment
- Physical DB storage

**Answer:** Loose coupling and responsiveness

---
### Q117 — System Architectures
**Question:** System Architectures In Microservices, each service:

- Shares single DB schema
- **[CORRECT]** Is independently deployable
- Cannot scale individually
- Must use same language

**Answer:** Is independently deployable

---
### Q118 — System Architectures
**Question:** System Architectures Microservices vs Monolithic: Microservices allow:

- Single point of failure
- **[CORRECT]** Independent scaling and deployment
- Tightly coupled modules
- No network overhead

**Answer:** Independent scaling and deployment

---
### Q119 — System Architectures
**Question:** System Architectures Event-driven architecture uses:

- Synchronous method calls only
- **[CORRECT]** Asynchronous events and queues
- Only microservices
- Single database

**Answer:** Asynchronous events and queues

---
### Q120 — System Architectures
**Question:** System Architectures Scenario: Online shopping site expects millions of concurrent users. Which system architecture is best?

- Monolithic single server
- **[CORRECT]** Microservices with load balancers
- Single-threaded server
- Event log only

**Answer:** Microservices with load balancers

---
### Q121 — System Architectures
**Question:** System Architectures Event-driven system: Producer creates 1000 events/sec, consumer processes 500/sec. What happens?

- **[CORRECT]** Queue backlog increases; solution: scale consumers or rate-limit
- Data lost automatically
- Transactions rollback
- System halts

**Answer:** Queue backlog increases; solution: scale consumers or rate-limit

---
### Q122 — System Architectures
**Question:** System Architectures Scenario: System with 5 microservices, DB read-heavy. How to optimize?

- **[CORRECT]** Use caching, replication, separate DB per service
- Single DB only
- Merge services
- Remove normalization

**Answer:** Use caching, replication, separate DB per service

---
### Q123 — System Architectures
**Question:** System Architectures Which architecture suits real-time messaging app?

- **[CORRECT]** Event-driven with pub-sub queues
- Monolithic only
- Single-threaded DB
- Layered UI only

**Answer:** Event-driven with pub-sub queues

---
### Q124 — System Architectures
**Question:** System Architectures Which design pattern helps decouple services for asynchronous processing?

- **[CORRECT]** Publisher-Subscriber (Pub/Sub)
- Singleton
- Factory
- Adapter

**Answer:** Publisher-Subscriber (Pub/Sub)

---
### Q125 — System Architectures
**Question:** System Architectures Which architectural style is best suited for large, highly complex systems with multiple independent components?

- Monolithic architecture
- **[CORRECT]** Microservices architecture
- Layered architecture
- Event-driven architecture

**Answer:** Microservices architecture

---
### Q126 — System Architectures
**Question:** System Architectures What does a microservices architecture aim to achieve?

- It combines all services into one large unit.
- **[CORRECT]** It divides services into smaller, independently deployable units.
- It uses a single database schema for all services.
- It reduces the system's scalability.

**Answer:** It divides services into smaller, independently deployable units.

---
### Q127 — System Architectures
**Question:** System Architectures How do microservices typically communicate with each other?

- By using a shared database
- **[CORRECT]** Through APIs or message queues, allowing for asynchronous communication
- Through direct function calls
- By sharing memory space

**Answer:** Through APIs or message queues, allowing for asynchronous communication

---
### Q128 — System Architectures
**Question:** System Architectures In what case is event-driven architecture the most useful?

- For systems requiring synchronous data processing
- **[CORRECT]** For applications that respond to real-time events asynchronously
- For systems requiring tight data consistency at all times
- For systems that do not process external data

**Answer:** For applications that respond to real-time events asynchronously

---
### Q129 — System Architectures
**Question:** System Architectures How do microservices improve scalability?

- By combining all services into one large unit.
- **[CORRECT]** By enabling independent scaling of each service.
- By using a single large database for all services.
- By ensuring tight coupling between services.

**Answer:** By enabling independent scaling of each service.

---
### Q130 — System Architectures
**Question:** System Architectures Which design pattern helps in decoupling services for asynchronous communication?

- Factory pattern
- **[CORRECT]** Publisher-Subscriber (Pub/Sub) pattern
- Adapter pattern
- Singleton pattern

**Answer:** Publisher-Subscriber (Pub/Sub) pattern

---
### Q131 — System Architectures
**Question:** System Architectures In microservices architecture, which of the following is a key challenge?

- **[CORRECT]** Managing inter-service communication
- Handling horizontal scaling
- Ensuring high availability
- Managing a monolithic database

**Answer:** Managing inter-service communication

---
### Q132 — System Architectures
**Question:** System Architectures Which of the following architectural patterns supports independent deployment and scaling of services?

- Monolithic architecture
- Layered architecture
- **[CORRECT]** Microservices architecture
- Client-Server architecture

**Answer:** Microservices architecture

---
### Q133 — System Architectures
**Question:** System Architectures Which of the following is a disadvantage of using a monolithic architecture?

- It promotes independent deployment of services
- **[CORRECT]** It simplifies development but can be difficult to scale as the system grows
- It supports microservices with ease
- It allows for better fault isolation

**Answer:** It simplifies development but can be difficult to scale as the system grows

---
### Q134 — System Architectures
**Question:** System Architectures Which architectural pattern allows services to be independently deployed and scaled?

- Monolithic architecture
- Layered architecture
- **[CORRECT]** Microservices architecture
- Client-Server architecture

**Answer:** Microservices architecture

---
### Q135 — System Architectures
**Question:** System Architectures Which design pattern is most suitable for decoupling services in an asynchronous system?

- Factory pattern
- **[CORRECT]** Publisher-Subscriber (Pub/Sub) pattern
- Adapter pattern
- Singleton pattern

**Answer:** Publisher-Subscriber (Pub/Sub) pattern

---
### Q158 — System Design
**Question:** System Design Which of the following best describes system design?

- Planning hardware layout
- **[CORRECT]** Converting requirements into a blueprint of the system
- Writing actual program code
- Deploying applications

**Answer:** Converting requirements into a blueprint of the system

---
### Q159 — System Design
**Question:** System Design Which of the following is a functional requirement?

- System should handle 10,000 users
- **[CORRECT]** Payment module should calculate tax correctly
- System should be maintainable
- System should be fault-tolerant

**Answer:** Payment module should calculate tax correctly

---
### Q160 — System Design
**Question:** System Design Microservices system: one service fails. Best design principle applied?

- **[CORRECT]** Fault tolerance with retries/circuit breaker
- Ignore failures
- Merge into monolith
- Only use primary key

**Answer:** Fault tolerance with retries/circuit breaker

---
### Q161 — System Design
**Question:** System Design Scenario: System must handle millions of orders/day with minimal downtime. Which combination is best?

- **[CORRECT]** Event-driven + microservices + replication + sharding
- Monolith only
- Single server DB
- No indexing

**Answer:** Event-driven + microservices + replication + sharding

---
### Q162 — System Design
**Question:** System Design Which of the following is a key benefit of using caching in system design?

- Increased disk space usage
- **[CORRECT]** Reduced database load and faster data retrieval
- Simplified database management
- Reduced system complexity

**Answer:** Reduced database load and faster data retrieval

---
### Q163 — System Design
**Question:** System Design What is the role of a load balancer in a system design?

- To store data in a central location
- **[CORRECT]** To distribute traffic evenly across multiple servers
- To manage database queries
- To ensure fault tolerance and replication

**Answer:** To distribute traffic evenly across multiple servers

---
### Q164 — System Design
**Question:** System Design What is the most important principle for systems with large traffic and high availability requirements?

- Centralized data management
- **[CORRECT]** High availability and fault tolerance
- Data consistency across all nodes
- Redundant infrastructure

**Answer:** High availability and fault tolerance

---
### Q165 — System Design
**Question:** System Design What is the primary advantage of using a distributed database over a monolithic database?

- Lower maintenance cost
- **[CORRECT]** Better scalability and fault tolerance
- Simpler management of large data
- Reduced complexity in queries

**Answer:** Better scalability and fault tolerance

---
### Q166 — System Design
**Question:** System Design What is the key advantage of using a distributed database compared to a monolithic database?

- Lower maintenance cost
- **[CORRECT]** Better scalability and fault tolerance
- Simpler management of large data
- Reduced complexity in queries

**Answer:** Better scalability and fault tolerance

---
### Q169 — Microservices Challenges
**Question:** Microservices Challenges Which microservices drawback is common?

- Tight coupling
- **[CORRECT]** Complex deployment
- Data redundancy always
- No scalability

**Answer:** Complex deployment

---
### Q170 — Microservices Challenges
**Question:** Microservices Challenges In microservices, which design issue arises if all services use the same DB?

- **[CORRECT]** Coupling increases
- Latency decreases
- Modularity improves
- Security increases

**Answer:** Coupling increases

---
### Q171 — Microservices Challenges
**Question:** Microservices Challenges Which is the major challenge of implementing microservices architecture?

- Lack of scalability
- **[CORRECT]** Difficulties in inter-service communication, monitoring, and deployment management
- No support for multiple languages
- High redundancy

**Answer:** Difficulties in inter-service communication, monitoring, and deployment management

---
### Q172 — Microservices Communication
**Question:** Microservices Communication Which microservices communication style is most common?

- File Transfer
- **[CORRECT]** REST API
- Shared Database
- Batch Processing

**Answer:** REST API

---
### Q174 — Microservices Design
**Question:** Microservices Design Which design pattern is most used in microservices?

- Observer
- Singleton
- **[CORRECT]** API Gateway
- Factory

**Answer:** API Gateway

---
### Q176 — Modularity
**Question:** Modularity Why is modularity important in system design?

- **[CORRECT]** Because it allows each part of the system to be designed independently, making testing and debugging easier.
- Because it reduces coding effort.
- Because it automatically improves performance.
- Because it ensures hardware compatibility.

**Answer:** Because it allows each part of the system to be designed independently, making testing and debugging easier.

---
### Q178 — Monitoring and Logging
**Question:** Monitoring and Logging Why is monitoring and logging important in large-scale systems?

- **[CORRECT]** Because they help in detecting failures, debugging issues, and improving performance of distributed applications
- Because they reduce redundancy
- Because they enforce 3NF
- Because they provide caching

**Answer:** Because they help in detecting failures, debugging issues, and improving performance of distributed applications

---
### Q179 — Monitoring and Logging
**Question:** Monitoring and Logging Why is monitoring and logging critical for large-scale systems?

- **[CORRECT]** They assist in detecting failures, debugging, and improving the performance of distributed applications
- They help reduce redundancy
- They enforce database normalization
- They enable caching of data

**Answer:** They assist in detecting failures, debugging, and improving the performance of distributed applications

---
### Q182 — Multivalued Dependency
**Question:** Multivalued Dependency Which of the following is a multivalued dependency example?

- Roll_No → Course
- **[CORRECT]** Student →> Hobby
- Teacher → Class
- Order → Customer

**Answer:** Student →> Hobby

---
### Q184 — Non-functional Requirements
**Question:** Non-functional Requirements Which is a non-functional requirement for a ticket booking system?

- Ticket cancellation feature
- Ticket seat selection feature
- **[CORRECT]** 99.9% uptime guarantee
- Ticket refund feature

**Answer:** 99.9% uptime guarantee

---
### Q186 — Normalization
**Question:** Normalization Which normalization form eliminates partial dependency?

- 1NF
- **[CORRECT]** 2NF
- 3NF
- BCNF

**Answer:** 2NF

---
### Q187 — Normalization
**Question:** Normalization A table has attributes: (OrderID, CustomerID, CustomerName). Which normalization is violated?

- 1NF
- 2NF
- **[CORRECT]** 3NF
- BCNF

**Answer:** 3NF

---
### Q188 — Normalization
**Question:** Normalization A university database uses StudentID as PK and stores DepartmentName in the same table. A change in department name requires updating many rows. Which design principle is violated?

- Atomicity
- Referential Integrity
- **[CORRECT]** Normalization
- Durability

**Answer:** Normalization

---
### Q189 — Normalization
**Question:** Normalization Which system design principle ensures minimal redundancy?

- Caching
- **[CORRECT]** Normalization
- Denormalization
- Indexing

**Answer:** Normalization

---
### Q190 — Normalization
**Question:** Normalization A relation in 2NF but not in 3NF will still have:

- No atomic attributes
- Partial dependency
- **[CORRECT]** Transitive dependency
- Trivial dependency

**Answer:** Transitive dependency

---
### Q191 — Normalization
**Question:** Normalization What is the drawback of too much normalization?

- Redundancy increases
- **[CORRECT]** Queries become complex with many joins
- Data inconsistency
- Lack of security

**Answer:** Queries become complex with many joins

---
### Q192 — Normalization
**Question:** Normalization Which database anomaly is solved by normalization?

- Insert anomaly
- Delete anomaly
- Update anomaly
- **[CORRECT]** All of the above

**Answer:** All of the above

---
### Q193 — Normalization
**Question:** Normalization Which of the following best defines normalization?

- Adding redundant attributes
- **[CORRECT]** Breaking down data into multiple related tables
- Storing everything in one table
- Increasing system speed

**Answer:** Breaking down data into multiple related tables

---
### Q194 — Normalization
**Question:** Normalization Why is 2NF required after 1NF?

- To remove redundancy due to transitive dependencies
- **[CORRECT]** To ensure no partial dependency exists between non-prime attributes and candidate keys
- To enforce atomic attributes
- To eliminate trivial functional dependency

**Answer:** To ensure no partial dependency exists between non-prime attributes and candidate keys

---
### Q195 — Normalization
**Question:** Normalization A database is in 2NF if:

- **[CORRECT]** It is in 1NF and has no partial dependency
- It is in 1NF and has no transitive dependency
- It is in BCNF
- It has atomic attributes only

**Answer:** It is in 1NF and has no partial dependency

---
### Q196 — Normalization
**Question:** Normalization A database is considered to be in 2NF if:

- **[CORRECT]** It is in 1NF and has no partial dependency
- It is in 1NF and has no transitive dependency
- It is in BCNF
- It only contains atomic attributes

**Answer:** It is in 1NF and has no partial dependency

---
### Q207 — Normalization
**Question:** Normalization First Normal Form (1NF) eliminates?

- **[CORRECT]** Repeating groups in tables
- Partial dependency
- Transitive dependency
- Candidate key redundancy

**Answer:** Repeating groups in tables

---
### Q208 — Normalization
**Question:** Normalization Second Normal Form (2NF) removes?

- Repeating groups
- **[CORRECT]** Partial dependencies
- Transitive dependencies
- Candidate keys

**Answer:** Partial dependencies

---
### Q209 — Normalization
**Question:** Normalization Third Normal Form (3NF) removes?

- Repeating groups
- Partial dependencies
- **[CORRECT]** Transitive dependencies
- Primary key uniqueness

**Answer:** Transitive dependencies

---
### Q211 — Normalization Benefits
**Question:** Normalization Benefits Which of the following is NOT a benefit of normalization?

- Removes redundancy
- Increases consistency
- **[CORRECT]** Improves query speed always
- Better data integrity

**Answer:** Improves query speed always

---
### Q213 — Normalization Forms
**Question:** Normalization Forms Which is the strongest normal form among these?

- 1NF
- 2NF
- 3NF
- **[CORRECT]** BCNF

**Answer:** BCNF

---
### Q215 — Normalization Levels
**Question:** Normalization Levels The highest level of normalization where every determinant is a candidate key is:

- 2NF
- 3NF
- **[CORRECT]** BCNF
- 4NF

**Answer:** BCNF

---
### Q217 — NoSQL Databases
**Question:** NoSQL Databases A NoSQL key-value store is preferred when:

- Data requires complex joins
- **[CORRECT]** Schema changes are frequent
- ACID compliance is mandatory
- Normalization is required

**Answer:** Schema changes are frequent

---
### Q219 — Partial Dependency
**Question:** Partial Dependency Which type of dependency occurs when a non-prime attribute is dependent on part of a candidate key?

- **[CORRECT]** Partial Dependency
- Transitive Dependency
- Trivial Dependency
- Multivalued Dependency

**Answer:** Partial Dependency

---
### Q221 — Performance
**Question:** Performance When comparing performance vs scalability, a single-threaded algorithm with high execution speed is an example of:

- High scalability, low performance
- **[CORRECT]** High performance, low scalability
- High both scalability and performance
- Low both scalability and performance

**Answer:** High performance, low scalability

---
### Q223 — Performance vs Scalability
**Question:** Performance vs Scalability Scalability means?

- Using fewer servers
- **[CORRECT]** System can handle increased load
- Low latency always
- Efficient storage only

**Answer:** System can handle increased load

---
### Q224 — Physical Schema
**Question:** Physical Schema Which database design level describes how data is stored physically?

- Conceptual Schema
- Logical Schema
- **[CORRECT]** Physical Schema
- None

**Answer:** Physical Schema

---
### Q226 — Primary Key
**Question:** Primary Key In a relational schema, “email” uniquely identifies each student. This attribute is a:

- Foreign Key
- Super Key
- **[CORRECT]** Primary Key
- Candidate Key

**Answer:** Primary Key

---
### Q228 — Real-Time Systems
**Question:** Real-Time Systems Which architecture suits real-time stock price updates?

- Client-Server
- Microservices
- **[CORRECT]** Event-Driven
- Monolithic

**Answer:** Event-Driven

---
### Q230 — Redundancy
**Question:** Redundancy A school DB stores teacher subjects inside student table. This redundancy leads to:

- High consistency
- **[CORRECT]** Update anomalies
- Lower latency
- Higher availability

**Answer:** Update anomalies

---
### Q231 — Redundancy
**Question:** Redundancy Why is redundancy considered both good and bad in system design?

- **[CORRECT]** Good for fault tolerance, bad for storage and synchronization issues
- Good for normalization, bad for indexing
- Good for vertical scaling, bad for caching
- Good for latency, bad for concurrency

**Answer:** Good for fault tolerance, bad for storage and synchronization issues

---
### Q234 — Referential Integrity
**Question:** Referential Integrity Which of these ensures referential integrity?

- **[CORRECT]** Foreign Key
- Primary Key
- Candidate Key
- Check Constraint

**Answer:** Foreign Key

---
### Q236 — Relational Database
**Question:** Relational Database Which database model uses rows and columns?

- Hierarchical model
- Network model
- **[CORRECT]** Relational model
- Graph model

**Answer:** Relational model

---
### Q238 — Relational Model
**Question:** Relational Model Which data model best represents complex relationships like “employees managing multiple projects with roles”?

- Relational
- Hierarchical
- **[CORRECT]** Network
- Key-Value

**Answer:** Network

---
### Q240 — Replication
**Question:** Replication Which design trade-off occurs when increasing replication factor in a distributed DB?

- Higher consistency, lower availability
- Lower fault tolerance, higher performance
- **[CORRECT]** Higher availability, increased storage cost
- Higher throughput, reduced durability

**Answer:** Higher availability, increased storage cost

---
### Q241 — Replication
**Question:** Replication Which is a drawback of replication in databases?

- Increased read latency
- **[CORRECT]** Higher storage requirements
- Reduced availability
- Lower fault tolerance

**Answer:** Higher storage requirements

---
### Q242 — Replication
**Question:** Replication In distributed databases, replication is mainly used for:

- **[CORRECT]** Increasing redundancy & availability
- Reducing latency
- Reducing cost
- Normalization

**Answer:** Increasing redundancy & availability

---
### Q243 — Replication
**Question:** Replication Why do we use replication in distributed databases?

- **[CORRECT]** To ensure high availability and disaster recovery by storing copies of the same data on multiple servers
- To enforce normalization
- To ensure strict 1NF
- To reduce redundancy

**Answer:** To ensure high availability and disaster recovery by storing copies of the same data on multiple servers

---
### Q248 — Request-Response
**Question:** Request-Response Which architectural style follows request-response?

- Event-Driven
- **[CORRECT]** Client-Server
- Microservices
- Peer-to-Peer

**Answer:** Client-Server

---
### Q250 — Requirements
**Question:** Requirements Which of these is a non-functional requirement?

- User login must be supported
- **[CORRECT]** System latency must be under 200ms
- Payment processing must be available
- Search service must return results

**Answer:** System latency must be under 200ms

---
### Q251 — Requirements
**Question:** Requirements Which one of these is a functional requirement?

- **[CORRECT]** System must provide user login
- System should recover in 1 min
- System latency <200ms
- System must be available 99.99%

**Answer:** System must provide user login

---
### Q252 — Requirements
**Question:** Requirements Which of the following indicates a non-functional requirement?

- System must allow password reset
- **[CORRECT]** System must process 10,000 req/sec
- System must display user profile
- System supports registration

**Answer:** System must process 10,000 req/sec

---
### Q253 — REST APIs
**Question:** REST APIs Which protocol is most commonly used in REST APIs?

- SMTP
- **[CORRECT]** HTTP
- FTP
- SSH

**Answer:** HTTP

---
### Q255 — Rollback
**Question:** Rollback A developer uses `ROLLBACK` after executing `DELETE FROM Employees;`. The result is:

- Rows permanently deleted
- **[CORRECT]** Rows restored
- Only schema deleted
- Foreign keys dropped

**Answer:** Rows restored

---
### Q257 — Scalability
**Question:** Scalability A system is said to be scalable when:

- It supports multiple programming languages
- **[CORRECT]** It can handle increasing workload without performance drop
- It uses cloud-based storage
- It is fault-tolerant

**Answer:** It can handle increasing workload without performance drop

---
### Q258 — Scalability
**Question:** Scalability Vertical scaling means:

- Adding more machines to handle load
- **[CORRECT]** Upgrading a single machine’s resources
- Distributing DB across regions
- Caching data

**Answer:** Upgrading a single machine’s resources

---
### Q259 — Scalability
**Question:** Scalability Horizontal scaling is best for:

- CPU-intensive single-threaded tasks
- **[CORRECT]** Applications needing high fault-tolerance
- Low traffic systems
- Single-user desktop apps

**Answer:** Applications needing high fault-tolerance

---
### Q260 — Scalability
**Question:** Scalability Horizontal scaling vs vertical scaling: Horizontal scaling:

- Upgrade existing server
- **[CORRECT]** Add more servers
- Reduce number of DBs
- Add more RAM to single machine

**Answer:** Add more servers

---
### Q261 — Scalability
**Question:** Scalability For read-heavy system, which design improves performance?

- Normalized DB only
- **[CORRECT]** Denormalization + caching
- Reduce replicas
- Use 1NF only

**Answer:** Denormalization + caching

---
### Q269 — Fault Tolerance
**Question:** Fault Tolerance A system that continues to work even if a node fails is said to have:

- **[CORRECT]** Fault tolerance
- Strong consistency
- High throughput
- Weak availability

**Answer:** Fault tolerance

---
### Q270 — Fault Tolerance
**Question:** Fault Tolerance Which architectural principle ensures fault tolerance in distributed systems?

- **[CORRECT]** Redundancy
- Caching
- Cohesion
- Normalization

**Answer:** Redundancy

---
### Q271 — Fault Tolerance
**Question:** Fault Tolerance A system that remains operational even if some components fail is called:

- Scalable
- **[CORRECT]** Fault-tolerant
- Modular
- Layered

**Answer:** Fault-tolerant

---
### Q272 — Fault Tolerance
**Question:** Fault Tolerance Which property ensures that if a server crashes mid-process, the system can resume without data corruption?

- Scalability
- Consistency
- **[CORRECT]** Fault Tolerance
- Reliability

**Answer:** Fault Tolerance

---
### Q276 — Functional Dependencies
**Question:** Functional Dependencies Which of the following represents a trivial functional dependency?

- A → B
- **[CORRECT]** A → A
- AB → C
- C → D

**Answer:** A → A

---
### Q278 — Functional Dependency
**Question:** Functional Dependency Which is an example of functional dependency in a Student table?

- **[CORRECT]** RollNo → Name
- Name → RollNo
- RollNo → RollNo
- RollNo → Department, CGPA

**Answer:** RollNo → Name

---
### Q279 — Functional Dependency
**Question:** Functional Dependency Which of these is a non-trivial functional dependency?

- A → A
- **[CORRECT]** Roll_No → Name
- Roll_No → Roll_No
- (Name, Age) → Name

**Answer:** Roll_No → Name

---
### Q280 — Functional Dependency
**Question:** Functional Dependency Which of these best describes functional dependency?

- A relationship between rows
- **[CORRECT]** A relationship where one attribute determines another
- A relationship between two databases
- A key that identifies tuples uniquely

**Answer:** A relationship where one attribute determines another

---
### Q284 — Functional Dependency
**Question:** Functional Dependency If A -> B, it means?

- **[CORRECT]** B is dependent on A
- A is dependent on B
- A and B independent
- A is redundant

**Answer:** B is dependent on A

---
### Q285 — Functional Requirements
**Question:** Functional Requirements Which is NOT a functional requirement in system design?

- Login/Logout
- Transaction Management
- **[CORRECT]** Latency < 200ms
- Search Feature

**Answer:** Latency < 200ms

---
### Q287 — Fundamentals of Database
**Question:** Fundamentals of Database A database is best defined as?

- **[CORRECT]** A structured collection of related data
- A simple text document
- A computer program
- An operating system

**Answer:** A structured collection of related data

---
### Q288 — Fundamentals of Database
**Question:** Fundamentals of Database Which of the following is not a typical database characteristic?

- **[CORRECT]** Data redundancy
- Data integrity
- Concurrent access
- Data isolation

**Answer:** Data redundancy

---
### Q289 — Fundamentals of System Design
**Question:** Fundamentals of System Design Which of the following best defines System Design?

- The process of coding a system
- **[CORRECT]** The process of specifying architecture, components, modules, and data for a system
- The process of testing a system
- The process of documenting user requirements

**Answer:** The process of specifying architecture, components, modules, and data for a system

---
### Q290 — Fundamentals of System Design
**Question:** Fundamentals of System Design Which design approach starts from top-level system view and breaks it into subsystems?

- Bottom-up
- **[CORRECT]** Top-down
- Agile
- Hybrid

**Answer:** Top-down

---
### Q291 — Fundamentals of System Design
**Question:** Fundamentals of System Design How would you define System Design?

- The process of coding a system
- **[CORRECT]** The process of specifying the system architecture, components, modules, and data
- The process of testing a system
- The process of documenting user requirements

**Answer:** The process of specifying the system architecture, components, modules, and data

---
### Q294 — Fundamentals of System Design
**Question:** Fundamentals of System Design System design primarily focuses on?

- Developing cost estimation
- **[CORRECT]** Creating scalable, reliable, and efficient systems
- Writing only frontend code
- Designing UI and UX only

**Answer:** Creating scalable, reliable, and efficient systems

---
### Q296 — GRANT
**Question:** GRANT Which SQL command is used to assign privileges to a user?

- **[CORRECT]** GRANT
- COMMIT
- ALTER
- REVOKE

**Answer:** GRANT

---
### Q298 — Graph Databases
**Question:** Graph Databases Why is a graph database better suited for social networks?

- **[CORRECT]** Because it can efficiently represent and query complex relationships like friends, followers, and connections
- Because it normalizes data automatically
- Because it enforces ACID properties
- Because it is easier to implement

**Answer:** Because it can efficiently represent and query complex relationships like friends, followers, and connections

---
### Q300 — HAVING Clause
**Question:** HAVING Clause SQL HAVING clause is used with:

- Individual rows
- **[CORRECT]** Aggregate functions
- Data definition
- Foreign keys

**Answer:** Aggregate functions

---
### Q302 — Hierarchical Data
**Question:** Hierarchical Data Which type of database is better suited for hierarchical data?

- Relational DB
- Document DB
- **[CORRECT]** Graph DB
- Columnar DB

**Answer:** Graph DB

---
### Q304 — Hierarchical Model
**Question:** Hierarchical Model Which database model organizes data into a tree structure?

- Relational
- Network
- **[CORRECT]** Hierarchical
- Object-Oriented

**Answer:** Hierarchical

---
### Q306 — Horizontal Scaling
**Question:** Horizontal Scaling Which of these is a horizontal scaling example?

- Adding more CPU cores to a server
- **[CORRECT]** Adding more servers to handle requests
- Increasing RAM of a server
- Upgrading to SSD storage

**Answer:** Adding more servers to handle requests

---
### Q307 — Horizontal Scaling
**Question:** Horizontal Scaling Which of the following is a horizontal scaling example?

- Adding more RAM
- Adding more CPUs to a single machine
- **[CORRECT]** Adding more servers to distribute load
- Replacing HDD with SSD

**Answer:** Adding more servers to distribute load

---
### Q310 — Indexes
**Question:** Indexes Why do we need indexes in a database system?

- **[CORRECT]** They speed up data retrieval operations at the cost of extra space and slower writes
- They reduce redundancy
- They normalize the table
- They provide consistency

**Answer:** They speed up data retrieval operations at the cost of extra space and slower writes

---
### Q312 — Indexing
**Question:** Indexing In indexing, which type of index improves performance for searching “range of values”?

- Hash Index
- **[CORRECT]** B+ Tree Index
- Bitmap Index
- Unique Index

**Answer:** B+ Tree Index

---
### Q313 — Indexing
**Question:** Indexing Which algorithm is commonly used in database indexing?

- **[CORRECT]** B+ Tree
- DFS
- BFS
- Merge sort

**Answer:** B+ Tree

---
### Q316 — Indexing
**Question:** Indexing The main purpose of using indexing in databases is?

- **[CORRECT]** Speed up data retrieval
- Store backup
- Maintain logs
- Reduce redundancy

**Answer:** Speed up data retrieval

---
### Q317 — IoT Systems
**Question:** IoT Systems An IoT system generating sensor readings every second must prioritize:

- Strong consistency
- **[CORRECT]** High throughput
- Eventual consistency
- Durability only

**Answer:** High throughput

---
### Q319 — Isolation
**Question:** Isolation Which ACID property ensures “transactions execute in isolation, even when multiple are running”?

- Atomicity
- **[CORRECT]** Isolation
- Durability
- Consistency

**Answer:** Isolation

---
### Q321 — Keys
**Question:** Keys Which key may consist of more than one attribute?

- Primary Key
- **[CORRECT]** Composite Key
- Candidate Key
- Foreign Key

**Answer:** Composite Key

---
### Q322 — Keys
**Question:** Keys Which key uniquely identifies a tuple but may not be minimal?

- Candidate Key
- **[CORRECT]** Super Key
- Primary Key
- Foreign Key

**Answer:** Super Key

---
### Q323 — Keys
**Question:** Keys Which type of key is always minimal and unique?

- **[CORRECT]** Candidate Key
- Super Key
- Composite Key
- Foreign Key

**Answer:** Candidate Key

---
### Q324 — Keys
**Question:** Keys Which key uniquely identifies tuples in a table?

- Super key
- **[CORRECT]** Primary key
- Candidate key
- Foreign key

**Answer:** Primary key

---
### Q329 — Keys and Constraints
**Question:** Keys and Constraints A foreign key is used to?

- **[CORRECT]** Link tables together
- Control system latency
- Define indexes
- Measure throughput

**Answer:** Link tables together

---
### Q330 — Latency
**Question:** Latency A video streaming app faces user complaints of buffering despite having a powerful server. The primary issue is likely with:

- Reliability
- **[CORRECT]** Latency
- Maintainability
- Fault Tolerance

**Answer:** Latency

---
### Q331 — Latency
**Question:** Latency Latency can be reduced by:

- Adding more servers without load balancing
- **[CORRECT]** Using caching
- Increasing foreign key constraints
- Increasing normalization level

**Answer:** Using caching

---
### Q334 — Latency vs Throughput
**Question:** Latency vs Throughput Which is true about latency?

- **[CORRECT]** It measures response delay
- It measures work done per second
- It measures storage
- It measures bandwidth

**Answer:** It measures response delay

---
### Q335 — Layered Architecture
**Question:** Layered Architecture In layered architecture, which layer is responsible for interacting with the database?

- Presentation layer
- Business logic layer
- **[CORRECT]** Data access layer
- User interface

**Answer:** Data access layer

---
### Q337 — Load Balancing
**Question:** Load Balancing Which load balancing algorithm assigns requests to the server with the least active connections?

- Round robin
- **[CORRECT]** Least connections
- IP hash
- Random choice

**Answer:** Least connections

---
### Q338 — Load Balancing
**Question:** Load Balancing Why do we use load balancers in system design?

- **[CORRECT]** To distribute incoming requests evenly across servers, preventing overload and ensuring high availability
- To increase database redundancy
- To reduce system latency by caching data
- To provide data normalization

**Answer:** To distribute incoming requests evenly across servers, preventing overload and ensuring high availability

---
### Q341 — Loose Coupling
**Question:** Loose Coupling Which architecture is most suitable for loose coupling?

- Monolithic
- Layered
- **[CORRECT]** Event-Driven
- Client-Server

**Answer:** Event-Driven

---
### Q343 — Maintainability
**Question:** Maintainability Which design characteristic directly affects “how quickly new developers can understand and modify code”?

- Scalability
- **[CORRECT]** Maintainability
- Reliability
- Availability

**Answer:** Maintainability

---
### Q345 — Maintainability - Modular Design
**Question:** Maintainability - Modular Design Modular design helps maintainability because?

- Modules are tightly coupled
- **[CORRECT]** System is divided into independent parts
- It reduces features
- Avoids testing

**Answer:** System is divided into independent parts

---
### Q346 — Message Broker
**Question:** Message Broker Which of the following is an example of a message broker?

- MongoDB
- **[CORRECT]** Kafka
- Redis
- PostgreSQL

**Answer:** Kafka

---
### Q348 — Message Delivery
**Question:** Message Delivery A system requires “at least once” message delivery. The drawback of this choice is:

- Message loss
- **[CORRECT]** Duplicate processing
- High latency
- Lower fault tolerance

**Answer:** Duplicate processing

---
### Q350 — Message Queues
**Question:** Message Queues Why do we use message queues like RabbitMQ or Kafka in distributed systems?

- **[CORRECT]** To provide asynchronous communication between services, decoupling producers and consumers
- To increase CPU performance
- To reduce the need for caching
- To enforce ACID transactions

**Answer:** To provide asynchronous communication between services, decoupling producers and consumers

---
### Q352 — Microservices
**Question:** Microservices Which system design pattern often introduces challenges with distributed logging and monitoring?

- Monolithic
- Event-Driven
- **[CORRECT]** Microservices
- Layered

**Answer:** Microservices

---
### Q353 — Microservices
**Question:** Microservices Which architectural style fits best for a ride-hailing app (Uber)?

- Monolithic
- **[CORRECT]** Microservices
- File-based
- 2-tier client-server

**Answer:** Microservices

---
### Q356 — Microservices Advantages
**Question:** Microservices Advantages Which is an advantage of microservices over monolithic architecture?

- Easier debugging
- **[CORRECT]** Independent scaling and deployment
- Reduced network calls
- Simpler design

**Answer:** Independent scaling and deployment

---
### Q357 — Microservices Advantages
**Question:** Microservices Advantages Which one is a key advantage of microservices over monolithic architecture?

- **[CORRECT]** Easier unit testing
- Shared memory access
- Centralized database
- Less inter-service communication

**Answer:** Easier unit testing

---
### Q360 — Microservices Architecture
**Question:** Microservices Architecture Which architecture type allows scaling different services independently?

- Monolithic
- **[CORRECT]** Microservices
- Layered
- Client-Server

**Answer:** Microservices

---
### Q362 — Microservices Challenges
**Question:** Microservices Challenges Which statement about microservices is FALSE?

- Each service can scale independently
- Easier deployment of individual modules
- Requires distributed monitoring
- **[CORRECT]** Eliminates all inter-service communication overhead

**Answer:** Eliminates all inter-service communication overhead

---
### Q363 — Microservices Challenges
**Question:** Microservices Challenges A food delivery platform migrates from monolithic to microservices. Which new challenge is MOST likely to arise?

- Database joins become easier
- Code maintainability decreases
- **[CORRECT]** Network latency between services increases
- Logging becomes simpler

**Answer:** Network latency between services increases

---
### Q369 — Database Normalization
**Question:** Database Normalization BCNF ensures that?

- **[CORRECT]** Every determinant is a candidate key
- Partial dependencies are removed
- Transitive dependencies minimized
- Single attribute primary key

**Answer:** Every determinant is a candidate key

---
### Q370 — Database Schema
**Question:** Database Schema Which of the following best describes a database schema?

- The physical storage of data
- **[CORRECT]** The logical structure of the database
- A type of database query
- An index for faster retrieval

**Answer:** The logical structure of the database

---
### Q372 — Database Schemas
**Question:** Database Schemas Which schema is closest to user’s view?

- Physical schema
- Logical schema
- **[CORRECT]** Conceptual schema
- Relational schema

**Answer:** Conceptual schema

---
### Q374 — Database Transactions
**Question:** Database Transactions ACID property ensuring all steps of a transaction complete or none:

- Consistency
- **[CORRECT]** Atomicity
- Isolation
- Durability

**Answer:** Atomicity

---
### Q375 — Database Transactions
**Question:** Database Transactions Two-phase commit ensures:

- **[CORRECT]** Atomic distributed transactions
- Only read operations
- Eventual consistency
- Horizontal scaling

**Answer:** Atomic distributed transactions

---
### Q376 — Database Transactions
**Question:** Database Transactions Transaction isolation ensures:

- Users can read uncommitted data
- **[CORRECT]** Transactions do not interfere
- Transactions are atomic only
- Database size reduces

**Answer:** Transactions do not interfere

---
### Q377 — Database Transactions
**Question:** Database Transactions Scenario: Users updating profiles concurrently. Which DB property ensures updates are correct?

- Atomicity
- **[CORRECT]** Isolation
- Durability
- Redundancy

**Answer:** Isolation

---
### Q378 — Database Transactions
**Question:** Database Transactions Transaction logging helps in:

- **[CORRECT]** Recovery after crash
- Faster queries
- Denormalization
- Sharding

**Answer:** Recovery after crash

---
### Q384 — DBMS Concepts
**Question:** DBMS Concepts The notation (A, B → C) indicates:

- **[CORRECT]** C depends on A and B together
- C depends on A only
- C depends on B only
- None

**Answer:** C depends on A and B together

---
### Q385 — DBMS Concepts
**Question:** DBMS Concepts A trivial dependency is always:

- Useful
- **[CORRECT]** Satisfied
- Rejected
- Avoided

**Answer:** Satisfied

---
### Q386 — DBMS Concepts
**Question:** DBMS Concepts Multivalued dependency exists when:

- **[CORRECT]** Attribute depends on multiple independent attributes
- Attribute depends on composite key
- Attribute is foreign key
- Primary key depends on attribute

**Answer:** Attribute depends on multiple independent attributes

---
### Q387 — DBMS Concepts
**Question:** DBMS Concepts Functional dependency A → B indicates:

- **[CORRECT]** A uniquely determines B
- B uniquely determines A
- A and B are independent
- A is foreign key

**Answer:** A uniquely determines B

---
### Q392 — Decoupling
**Question:** Decoupling Which principle ensures decoupling in system design?

- **[CORRECT]** High cohesion, low coupling
- High redundancy
- High latency
- High modularity only

**Answer:** High cohesion, low coupling

---
### Q394 — Denormalization
**Question:** Denormalization Denormalization is mainly used for:

- **[CORRECT]** Improving performance
- Reducing redundancy
- Increasing consistency
- Removing anomalies

**Answer:** Improving performance

---
### Q395 — Denormalization
**Question:** Denormalization Which database design principle improves query speed using copies of data?

- Normalization
- Denormalization
- Sharding
- **[CORRECT]** Indexing

**Answer:** Indexing

---
### Q396 — Denormalization
**Question:** Denormalization Why is denormalization sometimes preferred in system design?

- To eliminate redundancy
- **[CORRECT]** To improve query performance at the cost of some redundancy
- To enforce constraints more strictly
- To ensure 3NF

**Answer:** To improve query performance at the cost of some redundancy

---
### Q400 — Dependency Types
**Question:** Dependency Types Which dependency occurs when a non-prime attribute depends on a part of candidate key?

- **[CORRECT]** Partial dependency
- Transitive dependency
- Trivial dependency
- Fully functional dependency

**Answer:** Partial dependency

---
### Q402 — Distributed Databases
**Question:** Distributed Databases In replication, leader-follower model:

- Followers push updates to leader
- **[CORRECT]** Leader pushes updates to followers
- No updates are allowed
- Followers act independently

**Answer:** Leader pushes updates to followers

---
### Q403 — Distributed Databases
**Question:** Distributed Databases Sharding a database means:

- **[CORRECT]** Splitting data into smaller partitions across servers
- Merging multiple tables
- Normalizing schema
- Adding indexes

**Answer:** Splitting data into smaller partitions across servers

---
### Q404 — Distributed Databases
**Question:** Distributed Databases Scenario: High write volume, database cannot handle load. Best solution?

- Vertical scaling only
- **[CORRECT]** Sharding + replication
- Remove indexes
- Denormalize only

**Answer:** Sharding + replication

---
### Q405 — Distributed Databases
**Question:** Distributed Databases How does sharding benefit large-scale databases?

- It combines all data into one node to simplify management.
- **[CORRECT]** It divides data into smaller partitions, distributing it across multiple servers.
- It reduces database complexity.
- It stores data in fewer locations for easy access.

**Answer:** It divides data into smaller partitions, distributing it across multiple servers.

---
### Q406 — Distributed Databases
**Question:** Distributed Databases Which of the following is a drawback of sharding in databases?

- Increased redundancy
- **[CORRECT]** More complex querying and management
- Reduced system availability
- Higher storage costs

**Answer:** More complex querying and management

---
### Q412 — Distributed Systems
**Question:** Distributed Systems Weak consistency in distributed systems means:

- All nodes always return the same data
- **[CORRECT]** Updates may not be immediately visible
- Writes are blocked until replicas are consistent
- System cannot scale

**Answer:** Updates may not be immediately visible

---
### Q413 — Distributed Systems
**Question:** Distributed Systems Eventual consistency ensures:

- Immediate consistency
- **[CORRECT]** Data will become consistent over time
- Strong isolation
- Transactions are always serializable

**Answer:** Data will become consistent over time

---
### Q414 — Distributed Systems
**Question:** Distributed Systems Strong consistency guarantees:

- **[CORRECT]** All nodes immediately reflect writes
- Writes are delayed
- Only master node updates
- Data may be inconsistent indefinitely

**Answer:** All nodes immediately reflect writes

---
### Q415 — Distributed Systems
**Question:** Distributed Systems CAP theorem limitation applies to:

- Single-server DB
- **[CORRECT]** Distributed systems
- Monolithic apps
- Relational schemas only

**Answer:** Distributed systems

---
### Q416 — Distributed Systems
**Question:** Distributed Systems Weak consistency example:

- **[CORRECT]** Social media likes may appear late
- Bank balance always updated immediately
- Logs stored in single file
- Database normalized

**Answer:** Social media likes may appear late

---
### Q417 — Distributed Systems
**Question:** Distributed Systems CAP theorem trade-off for global DB with partitions:

- Can have consistency, availability, partition tolerance together
- **[CORRECT]** Must choose between consistency and availability
- Partition tolerance not needed
- Only consistency matters

**Answer:** Must choose between consistency and availability

---
### Q418 — Distributed Systems
**Question:** Distributed Systems A distributed system with eventual consistency: what risk exists?

- **[CORRECT]** Temporary inconsistent reads
- Immediate data corruption
- Always crashes
- Cannot scale

**Answer:** Temporary inconsistent reads

---
### Q419 — Distributed Systems
**Question:** Distributed Systems Scenario: Multi-region users, system needs high availability. Best approach?

- **[CORRECT]** Geo-replication + load balancers
- Single region
- Monolith + vertical scaling
- No DB

**Answer:** Geo-replication + load balancers

---
### Q420 — Distributed Systems
**Question:** Distributed Systems In distributed systems, what does "partition tolerance" mean?

- **[CORRECT]** The system can continue operating if a network partition occurs.
- The system can lose some data during a partition.
- The system must always maintain consistency even with a partition.
- The system can only handle small network partitions.

**Answer:** The system can continue operating if a network partition occurs.

---
### Q421 — Distributed Systems
**Question:** Distributed Systems What is the primary advantage of using horizontal scaling in a distributed system?

- It increases redundancy by adding more nodes.
- **[CORRECT]** It allows the system to handle more requests by adding additional machines.
- It improves the speed of data retrieval.
- It reduces the complexity of system design.

**Answer:** It allows the system to handle more requests by adding additional machines.

---
### Q422 — Distributed Systems
**Question:** Distributed Systems How does CAP theorem impact distributed databases?

- It ensures that all three properties—Consistency, Availability, and Partition tolerance—are always guaranteed.
- **[CORRECT]** It means that a distributed system can only guarantee two of the three properties (Consistency, Availability, Partition tolerance) at once.
- It provides the option to choose between availability and consistency at all times.
- It removes the need for managing partitions in distributed databases.

**Answer:** It means that a distributed system can only guarantee two of the three properties (Consistency, Availability, Partition tolerance) at once.

---
### Q423 — Distributed Systems
**Question:** Distributed Systems Which consistency model offers the strongest guarantees in distributed systems?

- Eventual consistency
- **[CORRECT]** Strong consistency
- Causal consistency
- Linearizable consistency

**Answer:** Strong consistency

---
### Q424 — Distributed Systems
**Question:** Distributed Systems What role does replication play in distributed systems?

- It stores all data in a central location for easier access.
- **[CORRECT]** It distributes copies of data across multiple nodes to ensure availability and redundancy.
- It allows nodes to store data independently.
- It reduces database size by storing data in compact formats.

**Answer:** It distributes copies of data across multiple nodes to ensure availability and redundancy.

---
### Q425 — Distributed Systems
**Question:** Distributed Systems What is the primary advantage of strong consistency in distributed systems?

- Data is always inconsistent across nodes.
- **[CORRECT]** All nodes reflect the same data immediately after a write.
- The system will recover automatically after any failure.
- It ensures high throughput in data operations.

**Answer:** All nodes reflect the same data immediately after a write.

---
### Q426 — Distributed Systems
**Question:** Distributed Systems What is the primary goal of high availability in distributed systems?

- To ensure all data is always consistent across all nodes
- **[CORRECT]** To minimize downtime and allow the system to remain operational even during failures
- To handle as many requests as possible
- To reduce the storage requirements

**Answer:** To minimize downtime and allow the system to remain operational even during failures

---
### Q427 — Distributed Systems
**Question:** Distributed Systems What is the main advantage of using data replication in distributed systems?

- Improved scalability
- **[CORRECT]** Improved fault tolerance and availability
- Simplified database design
- Reduced data redundancy

**Answer:** Improved fault tolerance and availability

---
### Q428 — Distributed Systems
**Question:** Distributed Systems What does "eventual consistency" ensure in a distributed system?

- All nodes will have the same data at all times.
- Updates will be visible to all nodes immediately.
- **[CORRECT]** The system allows some inconsistencies for a period, but data will eventually be consistent.
- Transactions are always synchronized across nodes.

**Answer:** The system allows some inconsistencies for a period, but data will eventually be consistent.

---
### Q446 — Durability
**Question:** Durability Why is durability important in database transactions?

- **[CORRECT]** It ensures that once a transaction is committed, its result is permanently saved even after a crash or power failure
- It ensures high availability
- It prevents deadlocks
- It enforces normalization

**Answer:** It ensures that once a transaction is committed, its result is permanently saved even after a crash or power failure

---
### Q448 — ER Diagram
**Question:** ER Diagram In an ER diagram, a relationship is represented by:

- Ellipse
- Rectangle
- **[CORRECT]** Diamond
- Line

**Answer:** Diamond

---
### Q450 — Event-Driven Architecture
**Question:** Event-Driven Architecture Which of the following is an architectural style where events trigger actions asynchronously?

- Layered Architecture
- **[CORRECT]** Event-Driven Architecture
- Microservices Architecture
- Client-Server Architecture

**Answer:** Event-Driven Architecture

---
### Q451 — Event-Driven Architecture
**Question:** Event-Driven Architecture Which is an example of event-driven architecture in real life?

- Logging into a website
- **[CORRECT]** Placing an order → triggers email + shipment
- Requesting a page from server
- Normalizing a database

**Answer:** Placing an order → triggers email + shipment

---
### Q452 — Event-Driven Architecture
**Question:** Event-Driven Architecture Which one is an example of event-driven architecture?

- Online banking transaction approval
- **[CORRECT]** Push notification system
- Batch processing
- Command line calculator

**Answer:** Push notification system

---
### Q453 — Event-Driven Architecture
**Question:** Event-Driven Architecture Which system design pattern is used for real-time data streaming?

- **[CORRECT]** Event-driven
- Layered
- Monolithic
- MVC

**Answer:** Event-driven

---
### Q454 — Event-Driven Architecture
**Question:** Event-Driven Architecture Why is event-driven architecture widely used in real-time applications?

- **[CORRECT]** Because it processes events asynchronously, allowing immediate response and scalability
- Because it enforces relational integrity
- Because it prevents data redundancy
- Because it automatically normalizes schema

**Answer:** Because it processes events asynchronously, allowing immediate response and scalability

---
### Q460 — Eventual Consistency
**Question:** Eventual Consistency A “shopping cart” system that shows updated item counts after a few seconds is using:

- Strong consistency
- **[CORRECT]** Eventual consistency
- Weak consistency
- Strict consistency

**Answer:** Eventual consistency

---
### Q461 — Eventual Consistency
**Question:** Eventual Consistency In eventual consistency, conflicts in replicated data are often resolved using:

- Commit logs
- **[CORRECT]** Vector clocks
- Primary keys
- Stored procedures

**Answer:** Vector clocks

---
### Q462 — Eventual Consistency
**Question:** Eventual Consistency Which system ensures eventual consistency?

- ACID transactions
- **[CORRECT]** BASE systems
- Normalized databases
- Layered systems

**Answer:** BASE systems

---
### Q463 — Eventual Consistency
**Question:** Eventual Consistency Which one is an example of eventual consistency?

- Banking transaction
- **[CORRECT]** Social media likes counter
- Airline booking
- ATM withdrawal

**Answer:** Social media likes counter

---
### Q469 — Data Models
**Question:** Data Models Which of these is a data model?

- **[CORRECT]** Relational model
- Operating system model
- Network stack model
- Software design model

**Answer:** Relational model

---
### Q470 — Database Constraints
**Question:** Database Constraints Which constraint ensures that no null values are allowed?

- UNIQUE
- **[CORRECT]** NOT NULL
- CHECK
- FOREIGN KEY

**Answer:** NOT NULL

---
### Q471 — Database Constraints
**Question:** Database Constraints Which of the following is an example of Check Constraint?

- **[CORRECT]** Age > 18
- Name must be unique
- Email cannot be null
- Foreign key reference exists

**Answer:** Age > 18

---
### Q472 — Database Constraints
**Question:** Database Constraints Which constraint ensures a column cannot have duplicate values?

- CHECK
- **[CORRECT]** UNIQUE
- FOREIGN KEY
- NOT NULL

**Answer:** UNIQUE

---
### Q473 — Database Constraints
**Question:** Database Constraints CHECK constraint enforces:

- **[CORRECT]** Column value meets condition (e.g., Age > 18)
- Column cannot be null
- Column must be unique
- Column is foreign key

**Answer:** Column value meets condition (e.g., Age > 18)

---
### Q474 — Database Constraints
**Question:** Database Constraints Which constraint is best to ensure age > 18 and unique email?

- **[CORRECT]** CHECK + UNIQUE
- NOT NULL + FOREIGN KEY
- PRIMARY KEY only
- Denormalization

**Answer:** CHECK + UNIQUE

---
### Q475 — Database Constraints
**Question:** Database Constraints What is the role of foreign keys in relational databases?

- **[CORRECT]** To define relationships between tables
- To ensure the uniqueness of data
- To allow data to be normalized
- To provide faster access to queries

**Answer:** To define relationships between tables

---
### Q482 — Database Design
**Question:** Database Design Which of these is NOT part of database design?

- Conceptual Schema
- Logical Schema
- Physical Schema
- **[CORRECT]** Operational Schema

**Answer:** Operational Schema

---
### Q483 — Database Design
**Question:** Database Design The process of converting ER diagram into relational schema is called:

- **[CORRECT]** Mapping
- Normalization
- Indexing
- Transaction control

**Answer:** Mapping

---
### Q484 — Database Design
**Question:** Database Design Data Integrity ensures:

- Speed of data retrieval
- **[CORRECT]** Consistency and correctness of data
- Indexing is maintained
- Multiple copies of data exist

**Answer:** Consistency and correctness of data

---
### Q485 — Database Design
**Question:** Database Design Data redundancy may cause:

- Faster queries
- **[CORRECT]** Anomalies (insert/update/delete)
- Improved fault-tolerance
- Increased availability

**Answer:** Anomalies (insert/update/delete)

---
### Q486 — Database Design
**Question:** Database Design Normalization mainly reduces:

- Indexes
- **[CORRECT]** Redundancy and anomalies
- Query speed
- Database size to zero

**Answer:** Redundancy and anomalies

---
### Q487 — Database Design
**Question:** Database Design Denormalization is used for:

- Reducing anomalies
- **[CORRECT]** Improving read performance
- Strict ACID compliance
- Enforcing foreign keys

**Answer:** Improving read performance

---
### Q488 — Database Design
**Question:** Database Design Denormalization trade-off:

- **[CORRECT]** Improves reads but increases redundancy
- Removes anomalies
- Always reduces DB size
- Prevents concurrent updates

**Answer:** Improves reads but increases redundancy

---
### Q489 — Database Design
**Question:** Database Design Which of the following best describes data redundancy in database design?

- **[CORRECT]** Having extra copies of data for fault tolerance.
- Storing multiple tables with the same data for faster access.
- Storing non-unique data across multiple servers.
- Storing the same data in multiple formats for easier querying.

**Answer:** Having extra copies of data for fault tolerance.

---
### Q490 — Database Design
**Question:** Database Design What is the main benefit of a graph database in handling social relationships?

- It stores data in tables and columns.
- **[CORRECT]** It allows for efficient querying of complex relationships such as social networks.
- It can handle large unstructured data sets.
- It is best for storing transactional data.

**Answer:** It allows for efficient querying of complex relationships such as social networks.

---
### Q491 — Database Design
**Question:** Database Design What is the best approach to improve performance in read-heavy systems?

- Using only normalized data models
- **[CORRECT]** Applying denormalization and caching to speed up reads
- Reducing the number of replicas
- Using 1NF only

**Answer:** Applying denormalization and caching to speed up reads

---
### Q492 — Database Design
**Question:** Database Design Which database model is best for applications dealing with time-series data, such as sensor readings?

- Relational database
- Key-value store
- Columnar database
- **[CORRECT]** Time-series database

**Answer:** Time-series database

---
### Q493 — Database Design
**Question:** Database Design What does "sharding" in database design help achieve?

- Storing all data in a single server for easier management
- **[CORRECT]** Splitting large datasets across multiple servers to improve performance and scalability
- Replicating the entire database on multiple servers
- Compressing data to reduce storage costs

**Answer:** Splitting large datasets across multiple servers to improve performance and scalability

---
### Q494 — Database Design
**Question:** Database Design What is the process of converting an ER diagram to a relational schema called?

- **[CORRECT]** Mapping
- Normalization
- Indexing
- Transaction control

**Answer:** Mapping

---
### Q508 — Database Design Process
**Question:** Database Design Process In database design, the step of converting ER diagrams into relations is part of:

- Requirement Analysis
- **[CORRECT]** Logical Design
- Physical Design
- Maintenance

**Answer:** Logical Design

---
### Q510 — Database Fundamentals
**Question:** Database Fundamentals In Conceptual Data Model, which of the following is represented?

- Hardware layout
- **[CORRECT]** Business concepts and rules
- SQL queries
- Index structures

**Answer:** Business concepts and rules

---
### Q511 — Database Fundamentals
**Question:** Database Fundamentals The logical structure of a database is known as:

- Database instance
- **[CORRECT]** Database schema
- Data model
- Index

**Answer:** Database schema

---
### Q512 — Database Fundamentals
**Question:** Database Fundamentals Which schema is closest to user view?

- Physical schema
- Logical schema
- **[CORRECT]** External schema
- Conceptual schema

**Answer:** External schema

---
### Q513 — Database Fundamentals
**Question:** Database Fundamentals Database schema closest to hardware storage:

- Conceptual
- Logical
- **[CORRECT]** Physical
- External

**Answer:** Physical

---
### Q514 — Database Fundamentals
**Question:** Database Fundamentals In the conceptual data model, what is represented?

- Hardware layout
- **[CORRECT]** Business concepts and rules
- SQL queries
- Index structures

**Answer:** Business concepts and rules

---
### Q520 — Database Indexing
**Question:** Database Indexing Index vs no index: Which is true?

- **[CORRECT]** Index improves read, may slow writes
- Index improves writes only
- Index removes anomalies
- Index enforces consistency

**Answer:** Index improves read, may slow writes

---
### Q522 — Database Integrity
**Question:** Database Integrity Which key uniquely identifies each row in a table?

- **[CORRECT]** Primary Key
- Foreign Key
- Super Key
- Candidate Key

**Answer:** Primary Key

---
### Q523 — Database Integrity
**Question:** Database Integrity Candidate key is defined as?

- **[CORRECT]** Any minimal key that can uniquely identify a tuple
- A foreign key reference
- A redundant key
- The main key always used

**Answer:** Any minimal key that can uniquely identify a tuple

---
### Q524 — Database Integrity
**Question:** Database Integrity A super key can be defined as?

- **[CORRECT]** A set of attributes uniquely identifying tuples
- Primary key only
- Foreign key only
- Composite key only

**Answer:** A set of attributes uniquely identifying tuples

---
### Q525 — Database Keys
**Question:** Database Keys The set of attributes that uniquely identifies a row in a table is called:

- Primary Key
- Candidate Key
- **[CORRECT]** Super Key
- Foreign Key

**Answer:** Super Key

---
### Q526 — Database Keys
**Question:** Database Keys Which key uniquely identifies tuples but is not chosen as Primary Key?

- **[CORRECT]** Alternate Key
- Super Key
- Candidate Key
- Foreign Key

**Answer:** Alternate Key

---
### Q527 — Database Keys
**Question:** Database Keys A Super Key in DB is:

- Minimal set of attributes uniquely identifying a tuple
- **[CORRECT]** Any set of attributes uniquely identifying a tuple
- Candidate key not chosen as primary
- Foreign key referencing another table

**Answer:** Any set of attributes uniquely identifying a tuple

---
### Q528 — Database Keys
**Question:** Database Keys Candidate key is:

- **[CORRECT]** A super key with no extra attributes
- Same as primary key
- Foreign key in another table
- Non-unique key

**Answer:** A super key with no extra attributes

---
### Q529 — Database Keys
**Question:** Database Keys Primary key must:

- Allow duplicates
- **[CORRECT]** Be unique and not null
- Reference another table
- Be optional

**Answer:** Be unique and not null

---
### Q530 — Database Keys
**Question:** Database Keys Foreign key ensures:

- **[CORRECT]** Referential integrity
- Faster reads
- Denormalization
- Reduced latency

**Answer:** Referential integrity

---
### Q531 — Database Keys
**Question:** Database Keys Which set of attributes uniquely identifies a row in a table?

- Primary Key
- Candidate Key
- **[CORRECT]** Super Key
- Foreign Key

**Answer:** Super Key

---
### Q539 — Database Models
**Question:** Database Models Which type of database model is most appropriate for applications with complex relationships between entities?

- Relational database
- Document database
- **[CORRECT]** Graph database
- Key-value store

**Answer:** Graph database

---
### Q540 — Database Models
**Question:** Database Models Why would you use a NoSQL database in system design?

- To enforce ACID transactions
- **[CORRECT]** To support flexible schema design and better horizontal scaling
- To guarantee consistency across all data
- To use complex relational operations

**Answer:** To support flexible schema design and better horizontal scaling

---
### Q541 — Database Models
**Question:** Database Models Which type of database model is best suited for applications requiring complex many-to-many relationships?

- Relational Database
- Key-Value Store
- **[CORRECT]** Graph Database
- Document Database

**Answer:** Graph Database

---
### Q542 — Database Models
**Question:** Database Models Which of the following is the best database model for storing large amounts of structured data with predefined schema?

- NoSQL database
- **[CORRECT]** Relational database
- Column-family store
- Document-based database

**Answer:** Relational database

---
### Q543 — Database Models
**Question:** Database Models Which of the following is NOT an advantage of using NoSQL databases?

- Scalability
- Flexibility with schema
- **[CORRECT]** Support for ACID transactions
- High performance for large volumes of unstructured data

**Answer:** Support for ACID transactions

---
### Q544 — Database Models
**Question:** Database Models In which case would you typically use a document-based database?

- When data needs to be normalized into tables
- **[CORRECT]** For large-scale unstructured data with varying formats
- For handling complex relational queries
- When data integrity and ACID compliance are critical

**Answer:** For large-scale unstructured data with varying formats

---
### Q545 — Database Models
**Question:** Database Models Which database model is best suited for handling complex relationships such as many-to-many?

- Relational Database
- Key-Value Store
- **[CORRECT]** Graph Database
- Document Database

**Answer:** Graph Database

---
### Q546 — Database Models
**Question:** Database Models In which case would a document-based database be most suitable?

- When data needs to be normalized into tables
- **[CORRECT]** For handling large amounts of semi-structured data
- For handling complex relational queries
- When ACID compliance is critical

**Answer:** For handling large amounts of semi-structured data

---
### Q555 — Database Normalization
**Question:** Database Normalization Which type of dependency is removed when moving from 2NF to 3NF?

- Partial
- **[CORRECT]** Transitive
- Multivalued
- Trivial

**Answer:** Transitive

---
### Q556 — Database Normalization
**Question:** Database Normalization In BCNF, every functional dependency has:

- **[CORRECT]** A super key as determinant
- A prime attribute as determinant
- No transitive dependency
- Multivalued dependency allowed

**Answer:** A super key as determinant

---
### Q557 — Database Normalization
**Question:** Database Normalization In database normalization, redundancy is reduced to:

- **[CORRECT]** Improve consistency
- Slow down queries
- Increase anomalies
- Remove indexes

**Answer:** Improve consistency

---
### Q558 — Database Normalization
**Question:** Database Normalization 1NF requires:

- **[CORRECT]** Atomic attributes
- No transitive dependency
- No multivalued dependency
- Primary key

**Answer:** Atomic attributes

---
### Q559 — Database Normalization
**Question:** Database Normalization Partial dependency occurs when:

- Non-key attribute depends on full primary key
- **[CORRECT]** Non-key attribute depends on part of a composite key
- Key attribute depends on non-key attribute
- All dependencies are removed

**Answer:** Non-key attribute depends on part of a composite key

---
### Q560 — Database Normalization
**Question:** Database Normalization A table has attributes (EmployeeID, DeptID, DeptName, EmpSalary). DeptName depends on DeptID. To remove anomalies:

- **[CORRECT]** Normalize into Employee and Department tables
- Add index
- Merge into one table
- Ignore

**Answer:** Normalize into Employee and Department tables

---
### Q561 — Database Normalization
**Question:** Database Normalization Functional dependency R(A,B,C): A → B, B → C, candidate key = A. Which NF?

- **[CORRECT]** 3NF, BCNF violation
- 2NF
- 1NF
- BCNF satisfied

**Answer:** 3NF, BCNF violation

---
### Q569 — 1NF
**Question:** 1NF A table where multiple values are stored in a single cell violates:

- **[CORRECT]** 1NF
- 2NF
- 3NF
- BCNF

**Answer:** 1NF

---
### Q570 — 1NF
**Question:** 1NF In a 1NF (First Normal Form) relation, which condition must hold?

- **[CORRECT]** All attributes must be atomic
- No transitive dependency
- No partial dependency
- Each table must have a foreign key

**Answer:** All attributes must be atomic

---
### Q573 — 2NF
**Question:** 2NF What does 2NF mainly eliminate?

- Multivalued dependency
- Transitive dependency
- **[CORRECT]** Partial dependency
- Trivial dependency

**Answer:** Partial dependency

---
### Q575 — 3NF
**Question:** 3NF Which normalization form removes transitive dependencies?

- 1NF
- 2NF
- **[CORRECT]** 3NF
- BCNF

**Answer:** 3NF

---
### Q577 — ACID Properties
**Question:** ACID Properties If a bank transfer deducts money from one account but crashes before adding to another, which ACID property is violated?

- **[CORRECT]** Atomicity
- Durability
- Consistency
- Isolation

**Answer:** Atomicity

---
### Q578 — ACID Properties
**Question:** ACID Properties Which of these is an ACID property in DBMS?

- Concurrency
- Independence
- **[CORRECT]** Durability
- Security

**Answer:** Durability

---
### Q579 — ACID Properties
**Question:** ACID Properties Which property of DB ensures that if a transaction fails, changes are undone?

- **[CORRECT]** Atomicity
- Consistency
- Durability
- Isolation

**Answer:** Atomicity

---
### Q580 — ACID Properties
**Question:** ACID Properties Which property ensures that concurrent transactions do not interfere?

- **[CORRECT]** Isolation
- Consistency
- Atomicity
- Durability

**Answer:** Isolation

---
### Q581 — ACID Properties
**Question:** ACID Properties Which type of consistency is guaranteed by ACID property?

- Eventual consistency
- **[CORRECT]** Strong consistency
- Weak consistency
- Parallel consistency

**Answer:** Strong consistency

---
### Q587 — Advanced Database
**Question:** Advanced Database Replication in databases ensures?

- **[CORRECT]** Multiple copies of data across servers
- Single copy with more indexes
- Temporary cache only
- Backup not possible

**Answer:** Multiple copies of data across servers

---
### Q588 — Advanced Database
**Question:** Advanced Database Database sharding refers to?

- **[CORRECT]** Splitting database into horizontal partitions
- Storing multiple backups
- Using redundant keys
- Creating normalized schema

**Answer:** Splitting database into horizontal partitions

---
### Q589 — Advanced Database
**Question:** Advanced Database NoSQL databases are most suitable for?

- Fixed tabular schema
- **[CORRECT]** Unstructured or semi-structured big data
- Strict relational joins
- Transactional banking systems

**Answer:** Unstructured or semi-structured big data

---
### Q590 — Advanced System Design
**Question:** Advanced System Design In case of a network partition, a distributed system must choose between which two properties according to CAP theorem?

- **[CORRECT]** Consistency and Availability
- Scalability and Latency
- Maintainability and Reliability
- Throughput and Fault Tolerance

**Answer:** Consistency and Availability

---
### Q591 — Advanced System Design Concepts
**Question:** Advanced System Design Concepts Which architectural style organizes software as independently deployable services?

- Monolithic
- **[CORRECT]** Microservices
- Layered
- Client-Server

**Answer:** Microservices

---
### Q593 — Airline Systems
**Question:** Airline Systems An airline system that must never overbook tickets should prioritize:

- Availability
- Eventual consistency
- **[CORRECT]** Strong consistency
- Latency optimization

**Answer:** Strong consistency

---
### Q595 — Architectural Patterns
**Question:** Architectural Patterns Which of the following is NOT an architectural pattern?

- Layered architecture
- Event-driven architecture
- Pipe and filter
- **[CORRECT]** Bubble sort

**Answer:** Bubble sort

---
### Q597 — Architectural Patterns
**Question:** Architectural Patterns Monolithic architecture refers to?

- **[CORRECT]** Single large codebase
- Service-oriented microservices
- Event-driven queues
- Cloud deployment only

**Answer:** Single large codebase

---
### Q598 — Architectural Patterns
**Question:** Architectural Patterns Microservices architecture is characterized by?

- Single deployment unit
- **[CORRECT]** Independent deployable services
- Tightly coupled modules
- Manual scaling only

**Answer:** Independent deployable services

---
### Q599 — Architecture
**Question:** Architecture In Event-Driven Architecture, the Publisher-Subscriber model provides:

- Tight coupling
- **[CORRECT]** Loose coupling
- High redundancy
- Direct database dependency

**Answer:** Loose coupling

---
### Q601 — Availability vs Consistency
**Question:** Availability vs Consistency CAP theorem states you can’t have?

- **[CORRECT]** Consistency, Availability, and Partition Tolerance all at once
- Low latency always
- High storage space
- Clean code principles

**Answer:** Consistency, Availability, and Partition Tolerance all at once

---
### Q602 — Backup and Recovery
**Question:** Backup and Recovery Database backup is primarily used for?

- **[CORRECT]** Recovering data in case of failure
- Improving runtime performance
- Enforcing joins across tables
- Maintaining indexes

**Answer:** Recovering data in case of failure

---
### Q603 — Backup Strategies
**Question:** Backup Strategies A backup strategy that stores only changes since the last full backup is called:

- Snapshot
- **[CORRECT]** Incremental backup
- Differential backup
- Transaction log backup

**Answer:** Incremental backup

---
### Q605 — BASE Systems
**Question:** BASE Systems Which is a real-world example of BASE systems?

- Banking transactions
- **[CORRECT]** Online shopping cart
- Railway ticket booking
- Hospital patient record

**Answer:** Online shopping cart

---
### Q607 — BCNF
**Question:** BCNF In BCNF, every determinant must be a:

- Primary Key
- Candidate Key
- **[CORRECT]** Super Key
- Foreign Key

**Answer:** Super Key

---
### Q608 — BCNF
**Question:** BCNF Why do we use BCNF instead of 3NF sometimes?

- To remove trivial dependencies
- **[CORRECT]** To remove anomalies caused by candidate keys
- To ensure multivalued dependencies
- To increase redundancy

**Answer:** To remove anomalies caused by candidate keys

---
### Q609 — BCNF
**Question:** BCNF What does BCNF (Boyce-Codd Normal Form) aim to remove?

- Data redundancy
- Anomalies
- **[CORRECT]** Transitive dependency
- Partial dependency

**Answer:** Transitive dependency

---
### Q610 — BCNF
**Question:** BCNF Why is BCNF stricter than 3NF?

- **[CORRECT]** Because BCNF ensures every functional dependency has a candidate key as determinant, eliminating more redundancy than 3NF
- Because BCNF removes trivial dependencies
- Because BCNF deals only with transitive dependencies
- Because BCNF allows partial dependencies

**Answer:** Because BCNF ensures every functional dependency has a candidate key as determinant, eliminating more redundancy than 3NF

---
### Q615 — Cache Strategies
**Question:** Cache Strategies Which caching strategy ensures that the cache is updated when the database is updated?

- **[CORRECT]** Write-through
- Write-back
- Write-around
- Lazy loading

**Answer:** Write-through

---
### Q617 — Caching
**Question:** Caching Which system metric is MOST impacted when adding a cache layer between client and DB?

- **[CORRECT]** Latency
- Availability
- Durability
- Fault tolerance

**Answer:** Latency

---
### Q618 — Caching
**Question:** Caching Why is caching used in system design?

- **[CORRECT]** To store frequently accessed data in memory for faster retrieval, reducing database load
- To normalize database tables
- To remove functional dependencies
- To enforce foreign key relationships

**Answer:** To store frequently accessed data in memory for faster retrieval, reducing database load

---
### Q621 — CAP Theorem
**Question:** CAP Theorem In CAP theorem, if a distributed database sacrifices consistency, it ensures:

- Data freshness
- **[CORRECT]** Availability
- Transaction rollbacks
- Data loss prevention

**Answer:** Availability

---
### Q622 — CAP Theorem
**Question:** CAP Theorem A system that prioritizes “Availability” in CAP theorem may return:

- Always the latest data
- **[CORRECT]** Stale data
- No data until sync
- Error 404

**Answer:** Stale data

---
### Q623 — CAP Theorem
**Question:** CAP Theorem A distributed database system prioritizes partition tolerance. Which trade-off must it make according to CAP theorem?

- **[CORRECT]** Lose availability or consistency
- Lose only durability
- Lose fault tolerance
- Lose indexing capability

**Answer:** Lose availability or consistency

---
### Q624 — CAP Theorem
**Question:** CAP Theorem In distributed databases, CAP theorem states that:

- **[CORRECT]** Only two of Consistency, Availability, Partition Tolerance can be guaranteed
- All three can always be guaranteed
- Databases can ignore partition tolerance
- ACID properties are always satisfied

**Answer:** Only two of Consistency, Availability, Partition Tolerance can be guaranteed

---
### Q625 — CAP Theorem
**Question:** CAP Theorem In a distributed system, CAP theorem states that only ___ properties can be guaranteed simultaneously.

- 1
- **[CORRECT]** 2
- 3
- 4

**Answer:** 2

---
### Q626 — CAP Theorem
**Question:** CAP Theorem Why is CAP theorem important in system design?

- **[CORRECT]** It explains the trade-off between consistency, availability, and partition tolerance in distributed systems
- It ensures relational integrity
- It enforces schema normalization
- It reduces redundancy

**Answer:** It explains the trade-off between consistency, availability, and partition tolerance in distributed systems

---
### Q633 — CDN
**Question:** CDN CDN is mainly used to:

- Increase database storage
- **[CORRECT]** Deliver content faster to users based on location
- Improve API request speed
- Compress static files only

**Answer:** Deliver content faster to users based on location

---
### Q635 — CI/CD Pipelines
**Question:** CI/CD Pipelines In CI/CD pipelines, automatic rollback is triggered when:

- **[CORRECT]** Test cases fail
- Build succeeds
- Developer commits code
- Users complain

**Answer:** Test cases fail

---
### Q636 — CI/CD Pipelines
**Question:** CI/CD Pipelines A cloud-native app uses CI/CD pipelines. Which of the following ensures system stability before deployment?

- **[CORRECT]** Continuous Integration
- Continuous Deployment
- Canary Releases
- Horizontal Scaling

**Answer:** Continuous Integration

---
### Q639 — CI/CD Pipelines
**Question:** CI/CD Pipelines The purpose of CI/CD pipelines in development is?

- **[CORRECT]** Automating build, testing, and deployment
- Scaling up servers
- Database sharding
- Manual testing only

**Answer:** Automating build, testing, and deployment

---
### Q640 — Clean Code Principles
**Question:** Clean Code Principles Which is a clean code principle?

- **[CORRECT]** Meaningful variable names
- Ignoring comments
- Avoiding testing
- Not modularizing code

**Answer:** Meaningful variable names

---
### Q641 — Cloud Elasticity
**Question:** Cloud Elasticity What does “elasticity” mean in cloud system design?

- High scalability
- **[CORRECT]** Ability to automatically scale resources up/down based on demand
- Ability to recover after failure
- High redundancy

**Answer:** Ability to automatically scale resources up/down based on demand

---
### Q643 — Cloud Technologies
**Question:** Cloud Technologies Which cloud computing model offers the most flexibility by allowing users to manage infrastructure resources?

- Software as a Service (SaaS)
- Platform as a Service (PaaS)
- **[CORRECT]** Infrastructure as a Service (IaaS)
- Function as a Service (FaaS)

**Answer:** Infrastructure as a Service (IaaS)

---
### Q645 — Consistency
**Question:** Consistency In a distributed system, which ensures all nodes see the same data eventually?

- Strong consistency
- **[CORRECT]** Eventual consistency
- Referential consistency
- None

**Answer:** Eventual consistency

---
### Q646 — Consistency
**Question:** Consistency Why is consistency difficult to achieve in distributed systems?

- **[CORRECT]** Because all nodes must always agree on the same data, which requires synchronization and increases latency
- Because hardware is not compatible
- Because programming languages differ
- Because databases cannot store large data

**Answer:** Because all nodes must always agree on the same data, which requires synchronization and increases latency

---
### Q649 — Consistency Models
**Question:** Consistency Models An e-commerce app wants to ensure “high availability” during peak sales but is okay with users sometimes seeing slightly outdated inventory counts. Which consistency model should it choose?

- Strong consistency
- **[CORRECT]** Eventual consistency
- Weak consistency
- Linearizable consistency

**Answer:** Eventual consistency

---
### Q650 — Consistency Models
**Question:** Consistency Models A healthcare system requires every medical record update to be immediately reflected across all replicas. Which approach is most suitable?

- Eventual consistency
- **[CORRECT]** Strong consistency
- Weak consistency
- Sharded NoSQL database

**Answer:** Strong consistency

---
### Q651 — Consistency Models
**Question:** Consistency Models Why do we use eventual consistency in some systems instead of strong consistency?

- **[CORRECT]** Because it provides better performance and availability in distributed environments where immediate consistency is not critical
- Because it ensures ACID properties
- Because it guarantees durability
- Because it improves normalization

**Answer:** Because it provides better performance and availability in distributed environments where immediate consistency is not critical

---
### Q652 — Consistency Models
**Question:** Consistency Models Why do some systems use eventual consistency instead of strong consistency?

- **[CORRECT]** To enhance performance and availability in distributed environments where immediate consistency is not necessary
- To guarantee ACID properties
- To ensure durability
- To improve data normalization

**Answer:** To enhance performance and availability in distributed environments where immediate consistency is not necessary

---
### Q657 — Consistency Patterns
**Question:** Consistency Patterns Under weak consistency, a system may return?

- Always the latest data
- **[CORRECT]** Possibly stale data
- No data at all
- Guaranteed strongly consistent data

**Answer:** Possibly stale data

---
### Q658 — Constraints
**Question:** Constraints Which constraint restricts column values to a predefined condition?

- Foreign Key
- Primary Key
- **[CORRECT]** Check
- Not Null

**Answer:** Check

---
### Q659 — Constraints
**Question:** Constraints Which constraint ensures that a column cannot contain NULL values?

- UNIQUE
- **[CORRECT]** NOT NULL
- FOREIGN KEY
- CHECK

**Answer:** NOT NULL

---
### Q662 — Constraints
**Question:** Constraints A check constraint ensures?

- **[CORRECT]** Values in column meet condition
- No null values appear
- Primary key uniqueness
- Referential integrity

**Answer:** Values in column meet condition

---
### Q663 — Constraints
**Question:** Constraints Unique constraint ensures?

- **[CORRECT]** All values in column are distinct
- Values can repeat
- Nullable always
- Used for foreign keys only

**Answer:** All values in column are distinct

---
### Q664 — Constraints
**Question:** Constraints The NOT NULL constraint ensures?

- **[CORRECT]** Column cannot have null values
- Values must be unique
- Values cannot exceed limit
- Column cannot be indexed

**Answer:** Column cannot have null values

---
### Q665 — Coupling
**Question:** Coupling Which system design principle is violated in a tightly coupled system?

- **[CORRECT]** Modularity
- Cohesion
- Redundancy
- Caching

**Answer:** Modularity

---
### Q667 — Data Integrity
**Question:** Data Integrity Why is data integrity important in system design?

- **[CORRECT]** Because it ensures accuracy, consistency, and reliability of stored data over its entire lifecycle
- Because it increases system performance
- Because it prevents deadlocks
- Because it enforces scalability

**Answer:** Because it ensures accuracy, consistency, and reliability of stored data over its entire lifecycle

---
