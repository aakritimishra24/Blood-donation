import { TestCase } from '../types/bloodconnect';

export type UmlDiagramId =
  | 'usecase'
  | 'class'
  | 'sequence'
  | 'activity'
  | 'statemachine'
  | 'component'
  | 'deployment';

export interface UmlDiagramDoc {
  id: UmlDiagramId;
  title: string;
  umlType: string;
  purpose: string;
  consistencyLink: string;
  elementsAndRelationships: {
    element: string;
    umlNotation: string;
    roleInBloodConnect: string;
  }[];
  starUmlSteps: string[];
}

export const UML_DIAGRAMS_DOC: UmlDiagramDoc[] = [
  {
    id: 'usecase',
    title: '01. Use Case Diagram',
    umlType: 'Behavioral / Functional Scope',
    purpose:
      'Captures the external functional boundary of BloodConnect and illustrates how all five actors (Donor, Patient, Hospital, Blood Bank, Administrator) interact with core system services.',
    consistencyLink:
      'Every Use Case maps 1:1 to FR-01 through FR-13 in the SRS and decomposes directly into Sequence and Activity workflows.',
    elementsAndRelationships: [
      {
        element: 'System Boundary: BloodConnect Platform',
        umlNotation: 'UMLSubject / Rectangle enclosing use cases',
        roleInBloodConnect: 'Defines scope separating external actors from internal platform capabilities.',
      },
      {
        element: 'Actors: Donor, Patient, Hospital, Blood Bank, Administrator',
        umlNotation: 'UMLActor stick figures outside boundary',
        roleInBloodConnect: 'Five core operational and governance stakeholders.',
      },
      {
        element: '<<include>> relationships',
        umlNotation: 'Dashed arrow with «include» stereotype',
        roleInBloodConnect: 'Submit Emergency Request <<include>> Clinical Verification Gate; Check Inventory & Match Donors <<include>> Send Automated Alerts.',
      },
      {
        element: '<<extend>> relationships',
        umlNotation: 'Dashed arrow from extension to base with «extend»',
        roleInBloodConnect: 'Cancel Blood Request <<extend>> Track Request Status; Escalate Unmatched Request <<extend>> Match Donors.',
      },
    ],
    starUmlSteps: [
      'Launch StarUML and create a new project via File > New From Template > UML.',
      'In Model Explorer, right-click Model > Add Diagram > Use Case Diagram and rename it "BloodConnect Use Case Diagram".',
      'From the Toolbox (Use Case section), drag a "System Boundary" (Subject) onto the canvas and label it "BloodConnect System".',
      'Place five "Actor" elements outside the boundary: Donor, Patient, Hospital, Blood Bank, and Administrator.',
      'Add Use Cases inside the boundary: Register & Manage Profile, Toggle Availability, Respond to Request, Submit Blood Request, Track Request Status, Verify Clinical Request, Search Donors & Inventory, Manage Blood Inventory, Log Donation Record, Approve Users & Audit, Generate Analytics Reports, Send Automated Notifications.',
      'Connect each Actor to its primary Use Cases using "Association" (solid line without arrowheads).',
      'Select "Include" from the Toolbox and draw from "Submit Blood Request" to "Verify Clinical Request", and from "Search Donors & Inventory" to "Send Automated Notifications".',
      'Select "Extend" and draw from "Cancel Blood Request" to "Track Request Status".',
      'Align actors cleanly (primary users on the left, Hospital/Blood Bank/Admin on the right) and export via File > Export Diagram > PNG/SVG.',
    ],
  },
  {
    id: 'class',
    title: '02. Class Diagram',
    umlType: 'Structural Domain Model',
    purpose:
      'Defines the static object-oriented schema of BloodConnect, including generalization hierarchies, attributes with visibility, operational methods, associations, and exact multiplicities.',
    consistencyLink:
      'Class names (User, Donor, Patient, Hospital, BloodBank, BloodRequest, BloodUnit, DonationRecord, Notification) are used verbatim as lifelines in the Sequence Diagram and artifacts in the Component Diagram.',
    elementsAndRelationships: [
      {
        element: 'User (Abstract Base Class)',
        umlNotation: 'Class with italicized name {abstract}, attributes (-userId, -email, -role)',
        roleInBloodConnect: 'Provides common authentication and profile attributes inherited by all 5 actors.',
      },
      {
        element: 'Generalization (Inheritance)',
        umlNotation: 'Solid line with hollow closed triangle pointing to User',
        roleInBloodConnect: 'Donor, Patient, Hospital, BloodBank, and Administrator inherit from User.',
      },
      {
        element: 'BloodRequest ↔ Hospital / Patient',
        umlNotation: 'Association with multiplicity 1 (Hospital) to 0..* (BloodRequest)',
        roleInBloodConnect: 'A Hospital verifies and manages zero or more BloodRequests.',
      },
      {
        element: 'BloodBank ◆— BloodUnit (Composition)',
        umlNotation: 'Filled diamond at BloodBank (1) to 0..* BloodUnit',
        roleInBloodConnect: 'BloodUnit inventory records belong exclusively to a BloodBank lifecycle.',
      },
      {
        element: 'BloodRequest — Notification',
        umlNotation: 'Directed association (1) to (0..*)',
        roleInBloodConnect: 'Each request transition dispatches zero or more Notification records.',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Class Diagram and name it "BloodConnect Domain Class Diagram".',
      'Add a Class named "User". In the Property Editor, check "isAbstract = true". Add private (-) attributes: userId: UUID, fullName: String, email: String, passwordHash: String, role: UserRole, isActive: Boolean; and public (+) methods: login(), logout(), updateProfile().',
      'Create five subclasses: Donor, Patient, Hospital, BloodBank, Administrator. Add specialized attributes (e.g., Donor: bloodGroup: BloodGroup, city: String, isAvailable: Boolean, lastDonationDate: Date, medicalCleared: Boolean).',
      'Connect each subclass to User using "Generalization" from the Toolbox (drag from subclass to User).',
      'Create core domain classes: BloodRequest, BloodUnit, DonationRecord, Notification. Include typed attributes and state-transition methods on BloodRequest (verify(), match(), accept(), fulfill(), reject(), cancel()).',
      'Connect BloodBank to BloodUnit with "Composition" (filled diamond on BloodBank) and set multiplicities: end1 = 1, end2 = 0..*.',
      'Connect BloodRequest to Donor (0..1 to 0..*) and Hospital (0..* to 1), labeling association roles (+assignedDonor, +requestingHospital).',
      'Right-click the diagram canvas > Format > Auto Layout or manually align inheritance above domain classes, then verify all multiplicities in the Property Editor.',
    ],
  },
  {
    id: 'sequence',
    title: '03. Sequence Diagram',
    umlType: 'Behavioral Interaction Model',
    purpose:
      'Illustrates the chronological message exchange across Hospital, RequestController, InventoryService, DonorMatcher, NotificationService, BloodBank, and Donor during an emergency blood request.',
    consistencyLink:
      'Messages map directly to Class Diagram methods (createRequest, verifyRequest, checkInventory, findEligibleDonors, dispatchAlert, reserveUnits, confirmFulfillment).',
    elementsAndRelationships: [
      {
        element: 'Lifelines & Activation Bars',
        umlNotation: 'Dashed vertical lifelines with thin rectangular ExecutionSpecifications',
        roleInBloodConnect: 'Hospital, RequestController, InventoryService, DonorMatcher, BloodBank, Donor, NotificationService.',
      },
      {
        element: 'Synchronous Calls & Return Messages',
        umlNotation: 'Solid arrow with filled head (sync) and dashed arrow (return)',
        roleInBloodConnect: 'Request submission, clinical verification flag, and synchronous stock queries.',
      },
      {
        element: 'alt Combined Fragment',
        umlNotation: 'Frame labeled "alt" with dashed operand separator',
        roleInBloodConnect: 'Branch 1: [Screened units available] reserve units & notify Blood Bank; Branch 2: [Stock insufficient] query matched local Donors & send emergency SMS/Push.',
      },
      {
        element: 'Asynchronous Notification',
        umlNotation: 'Open-arrowhead solid line',
        roleInBloodConnect: 'Non-blocking alert dispatch via NotificationService to Donor.',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Sequence Diagram and name it "Emergency Blood Request Sequence".',
      'Add Lifelines horizontally: :Hospital, :RequestController, :InventoryService, :DonorMatcher, :BloodBank, :NotificationService, :Donor.',
      'Draw a synchronous Message from :Hospital to :RequestController labeled "1: submitRequest(bloodGroup, units, urgency)".',
      'Draw a self-message on :RequestController labeled "2: verifyMedicalOfficerSignOff()" setting status to Verified.',
      'Draw synchronous Message "3: checkScreenedStock(bloodGroup, city)" to :InventoryService and return "3.1: stockSummary".',
      'Drag a "Combined Fragment" onto the canvas covering :InventoryService through :Donor. Set interactionOperator = "alt".',
      'In the first operand [unitsAvailable >= unitsRequired], add "4: reserveUnits(requestId)" to :BloodBank and "5: notifyReservation()" via :NotificationService.',
      'Add a second operand [else: stock insufficient], call :DonorMatcher "6: findMatchingDonors(bloodGroup, city)", then asynchronous message "7: sendEmergencyAlert()" to :Donor.',
      'Below the fragment, add Donor acceptance "8: acceptDonation(requestId)" and Hospital finalization "9: confirmFulfillment()".',
    ],
  },
  {
    id: 'activity',
    title: '04. Activity Diagram',
    umlType: 'Process Workflow & Swimlanes',
    purpose:
      'Models the end-to-end operational workflow across four swimlanes (Patient/Hospital, BloodConnect System, Blood Bank, Donor) including clinical verification, parallel matching, and alternative rejection/cancellation paths.',
    consistencyLink:
      'Every Decision node aligns with guards in the State Machine Diagram and automated QA test paths.',
    elementsAndRelationships: [
      {
        element: 'Activity Partitions (Swimlanes)',
        umlNotation: 'Vertical Swimlane columns for each actor/system',
        roleInBloodConnect: 'Clarifies responsibility handoffs between Hospital, System, Blood Bank, and Donor.',
      },
      {
        element: 'Decision & Merge Nodes',
        umlNotation: 'Hollow diamonds with guarded outgoing ControlFlows [yes]/[no]',
        roleInBloodConnect: 'Clinical Verification Check, Screened Stock Sufficient Check, Donor Acceptance Check.',
      },
      {
        element: 'Fork & Join Nodes',
        umlNotation: 'Thick horizontal synchronization bars',
        roleInBloodConnect: 'Parallel dispatch of Blood Bank reservation request AND Donor SMS alerts.',
      },
      {
        element: 'Initial & Activity Final Nodes',
        umlNotation: 'Filled circle (start) and bullseye circle (end)',
        roleInBloodConnect: 'Marks request initiation and terminal Fulfilled / Rejected / Cancelled exit.',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Activity Diagram and name it "Emergency Blood Coordination Workflow".',
      'Add four vertical "Swimlane" (ActivityPartition) elements: Patient / Hospital, BloodConnect System, Blood Bank, and Donor.',
      'Place an "Initial Node" in Patient / Hospital, followed by Action "Submit Emergency Request".',
      'Transition to Decision Node "Clinically Verified by Medical Officer?". On [No], flow to Action "Mark Request Rejected" and Activity Final Node.',
      'On [Yes], flow into BloodConnect System Action "Record Verified Request" and Decision "Screened Stock Available?".',
      'Use a "Fork" bar when partial/donor backup is needed to run "Reserve Blood Bank Units" (in Blood Bank lane) and "Alert Eligible Local Donors" (in Donor lane) concurrently, then merge at a "Join" bar.',
      'In Hospital/Blood Bank lane, add Action "Perform Clinical Cross-Match & Compatibility Check", then Action "Issue Units & Mark Fulfilled", ending at Activity Final Node.',
    ],
  },
  {
    id: 'statemachine',
    title: '05. State Machine Diagram',
    umlType: 'Entity Lifecycle Model',
    purpose:
      'Explicitly defines the deterministic state transitions of a BloodRequest object across all seven required states: Pending, Verified, Matched, Accepted, Fulfilled, Rejected, and Cancelled.',
    consistencyLink:
      'Matches FR-06, FR-09, the live BloodConnect Request Board UI, and Test Case TC-09.',
    elementsAndRelationships: [
      {
        element: 'Initial Pseudostate (●)',
        umlNotation: 'Solid black circle transitioning to Pending',
        roleInBloodConnect: 'Request created upon form submission.',
      },
      {
        element: 'Core Lifecycle States',
        umlNotation: 'Rounded rectangles: Pending, Verified, Matched, Accepted, Fulfilled',
        roleInBloodConnect: 'Happy-path progression gated by medical verification and acceptance.',
      },
      {
        element: 'Terminal Exception States',
        umlNotation: 'Rounded rectangles: Rejected, Cancelled -> Final State (◉)',
        roleInBloodConnect: 'Rejected (failed medical verification or clinical mismatch); Cancelled (withdrawn by hospital/patient before fulfillment).',
      },
      {
        element: 'Transition Syntax: trigger [guard] / effect',
        umlNotation: 'Directed arrows with UML transition labels',
        roleInBloodConnect: 'e.g., verifyRequest [medicalOfficerSigned] / logVerifier().',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Statechart Diagram and name it "BloodRequest Lifecycle State Machine".',
      'Drag an "Initial" pseudostate onto the top-left of the canvas.',
      'Add seven "State" elements: Pending, Verified, Matched, Accepted, Fulfilled, Rejected, and Cancelled.',
      'Add a "Final State" element at the bottom-right.',
      'Connect Initial -> Pending with transition "submitRequest() / setTimestamp()".',
      'Connect Pending -> Verified with "verify() [isMedicalOfficer] / notifyMatchingEngine()".',
      'Connect Pending -> Rejected with "reject() [invalidClinicalData] / notifyRequester()".',
      'Connect Verified -> Matched with "matchFound() [stockOrDonorFound] / sendAlerts()".',
      'Connect Matched -> Accepted with "accept() [donorOrBankConfirmed] / lockAllocation()".',
      'Connect Accepted -> Fulfilled with "confirmIssuance() [crossMatchCleared] / decrementInventory()".',
      'Add Cancellation transitions from Pending, Verified, Matched, and Accepted to Cancelled with trigger "cancel() [beforeFulfillment] / releaseHold()".',
      'Connect Fulfilled, Rejected, and Cancelled to the Final State.',
    ],
  },
  {
    id: 'component',
    title: '06. Component Diagram',
    umlType: 'Logical Software Architecture',
    purpose:
      'Decomposes BloodConnect into modular deployable software components, explicitly showing provided interfaces (lollipops), required interfaces (sockets), and inter-component dependencies.',
    consistencyLink:
      'Reflects the 4-tier React + Express + PostgreSQL architecture and incremental Agile Scrum services.',
    elementsAndRelationships: [
      {
        element: 'Web Client SPA («component»)',
        umlNotation: 'Component box with «component» stereotype & component icon',
        roleInBloodConnect: 'Role-based UI for Donor, Patient, Hospital, Blood Bank, and Admin.',
      },
      {
        element: 'API Gateway & Auth Service («component»)',
        umlNotation: 'Component providing IAuthService',
        roleInBloodConnect: 'JWT/Session validation and RBAC enforcement.',
      },
      {
        element: 'Core Domain Services',
        umlNotation: 'RequestEngine, DonorRegistryService, InventoryService, AnalyticsService',
        roleInBloodConnect: 'Encapsulate business logic mapped to Sprints 2–5.',
      },
      {
        element: 'NotificationAdapter & PersistenceLayer',
        umlNotation: 'Components consuming external SMS/SMTP & PostgreSQL interfaces',
        roleInBloodConnect: 'Decouples domain state transitions from external gateway providers.',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Component Diagram and name it "BloodConnect Component Architecture".',
      'From Toolbox, add a "Component" named "BloodConnect Web SPA" and an "API Gateway & Auth Service" component.',
      'Add domain components: "Donor & Geo-Search Service", "Emergency Request Engine", "Blood Inventory Service", "Analytics & Reporting Engine", "Notification Adapter", and "Database Persistence Layer".',
      'Expose "Interface" elements (IAuthAPI, IRequestAPI, IInventoryAPI, INotificationPort, IRepository) using "Interface Realization" (dashed line with hollow triangle -> lollipop notation).',
      'Connect consuming components to those interfaces using "Dependency" arrows (dashed arrows) or socket/required-interface links.',
      'Group backend services inside a Package named "Application Server Tier" for architectural clarity.',
    ],
  },
  {
    id: 'deployment',
    title: '07. Deployment Diagram',
    umlType: 'Physical Infrastructure Topology',
    purpose:
      'Maps BloodConnect software artifacts onto physical and cloud hardware nodes, showing execution environments, communication protocols, and security boundaries.',
    consistencyLink:
      'Validates NFR-01 (latency), NFR-02 (availability), NFR-03 (TLS 1.3 encryption), and cloud OpEx infrastructure sizing.',
    elementsAndRelationships: [
      {
        element: 'Client Devices («device»)',
        umlNotation: '3D Node cube: Hospital Workstation & Donor Mobile Browser',
        roleInBloodConnect: 'Runs React SPA inside modern Chromium/Safari browser execution environment.',
      },
      {
        element: 'Cloud Application Server («executionEnvironment»)',
        umlNotation: '3D Node cube hosting bloodconnect-api.jar/js artifact',
        roleInBloodConnect: 'Runs Node.js/Express cluster behind TLS Load Balancer.',
      },
      {
        element: 'Database Server («device»)',
        umlNotation: '3D Node cube running PostgreSQL 16 + Automated Snapshot Volume',
        roleInBloodConnect: 'Stores encrypted user, donor, inventory, and audit logs.',
      },
      {
        element: 'External Notification Gateways («device»)',
        umlNotation: '3D Node cube for SMS & SMTP Relay',
        roleInBloodConnect: 'Delivers time-critical emergency alerts over HTTPS/TLS webhooks.',
      },
    ],
    starUmlSteps: [
      'Right-click Model > Add Diagram > Deployment Diagram and name it "BloodConnect Production Deployment".',
      'Drag four "Node" elements onto the canvas: "Client Devices (Hospital PC / Donor Mobile)", "API Load Balancer & App Cluster", "Primary PostgreSQL DB Server", and "External Notification Gateway (SMS/SMTP)".',
      'Inside "API Load Balancer & App Cluster", nest an Execution Environment Node labeled "<<executionEnvironment>> Node.js 22 Runtime" and place Artifact "<<artifact>> bloodconnect-server.ts".',
      'Inside "Primary PostgreSQL DB Server", place Artifact "<<artifact>> bloodconnect_prod_db" and "<<artifact>> encrypted_daily_backups".',
      'Connect Client Devices to API Cluster using "Communication Path" labeled "<<HTTPS / TLS 1.3>>".',
      'Connect API Cluster to DB Server labeled "<<TCP/IP / SSL Port 5432>>", and to Notification Gateway labeled "<<REST / HTTPS Webhook>>".',
    ],
  },
];

export const SYSTEM_ARCHITECTURE_LAYERS = [
  {
    layer: '1. Presentation Tier (Client Layer)',
    technology: 'React 19 + TypeScript + Tailwind CSS',
    responsibilities:
      'Role-tailored workspaces for Donors, Patients, Hospital Duty Officers, Blood Bank Managers, and Administrators. Enforces input validation and clinical verification disclaimers.',
  },
  {
    layer: '2. Application & Orchestration Tier (Service Layer)',
    technology: 'Node.js + Express REST API + RBAC Middleware',
    responsibilities:
      'Stateless controllers implementing Request Lifecycle State Machine, Donor Geo-Filter, FEFO Inventory Reservation, Notification Dispatch Queue, and Analytics Aggregator.',
  },
  {
    layer: '3. Data & Persistence Tier',
    technology: 'PostgreSQL 16 (Normalized Relational Schema) + Audit Log',
    responsibilities:
      'ACID-compliant transactions preventing double-allocation of blood units, indexed blood-group/city lookups, and immutable audit trails for medical verification events.',
  },
  {
    layer: '4. External Integration Tier',
    technology: 'SMS Gateway Webhook + SMTP Relay',
    responsibilities:
      'Asynchronous multi-channel emergency notifications with retry backoff and delivery status logging.',
  },
];

export const TEST_CASES: TestCase[] = [
  {
    id: 'TC-01',
    module: 'Authentication & RBAC',
    title: 'Role-Based Access Enforcement on Admin Analytics',
    testType: 'Security',
    precondition: 'User authenticated with Donor role token.',
    steps: '1. Send GET /api/admin/reports with Donor JWT. 2. Observe HTTP status code.',
    expectedResult: 'System returns HTTP 403 Forbidden and logs unauthorized access attempt.',
    actualResult: 'HTTP 403 Forbidden returned; audit event logged.',
    status: 'Pass',
  },
  {
    id: 'TC-02',
    module: 'User Governance',
    title: 'Hospital Account Approval by Administrator',
    testType: 'Integration',
    precondition: 'New Hospital account registered in Pending Approval state.',
    steps: '1. Log in as Administrator. 2. Approve hospital registration. 3. Attempt login as Hospital.',
    expectedResult: 'Hospital status transitions to Active and emergency request dashboard becomes accessible.',
    actualResult: 'Hospital status updated to Active; login succeeded.',
    status: 'Pass',
  },
  {
    id: 'TC-03',
    module: 'Donor Registry',
    title: 'Donor Availability Toggle & Persistence',
    testType: 'Unit',
    precondition: 'Donor DNR-101 logged in with available = true.',
    steps: '1. Toggle availability switch to Unavailable. 2. Refresh Donor directory.',
    expectedResult: 'Donor DNR-101 excluded from active emergency match queries.',
    actualResult: 'Donor excluded from active emergency search results.',
    status: 'Pass',
  },
  {
    id: 'TC-04',
    module: 'Donor Search',
    title: 'Blood Group & City Filter with Contact Masking',
    testType: 'Integration',
    precondition: 'Multiple donors in Bengaluru and Pune; request not yet accepted.',
    steps: '1. Query donors for Blood Group = O-, City = Bengaluru. 2. Inspect phone field.',
    expectedResult: 'Returns matching O- donors in Bengaluru with masked phone (+91 98*** **412).',
    actualResult: 'Returned DNR-101 with masked phone string.',
    status: 'Pass',
  },
  {
    id: 'TC-05',
    module: 'Emergency Request',
    title: 'Submit New Emergency Blood Request',
    testType: 'System',
    precondition: 'Patient or Hospital authenticated.',
    steps: '1. Enter Blood Group = O-, Component = Packed RBC, Units = 2, Urgency = Critical. 2. Submit form.',
    expectedResult: 'Request created with unique ID and initial status = Pending.',
    actualResult: 'Request REQ-4094 created in Pending state.',
    status: 'Pass',
  },
  {
    id: 'TC-06',
    module: 'Clinical Safety Gate',
    title: 'Block Matching Before Medical Officer Verification',
    testType: 'System',
    precondition: 'Request REQ-4093 is in Pending state (verifiedByMedicalOfficer = false).',
    steps: '1. Attempt to trigger donor matching or unit release directly.',
    expectedResult: 'System blocks transition and displays message requiring qualified medical personnel verification.',
    actualResult: 'Action blocked; clinical verification required prompt displayed.',
    status: 'Pass',
  },
  {
    id: 'TC-07',
    module: 'Matching Engine',
    title: 'Inventory-First Matching & Backup Donor Discovery',
    testType: 'Integration',
    precondition: 'Request REQ-4091 verified; 4 units O- PRBC available in Bengaluru.',
    steps: '1. Execute matching workflow for REQ-4091.',
    expectedResult: 'Request transitions Verified -> Matched, linking INV-201 and candidate donor DNR-101.',
    actualResult: 'Matched INV-201 and DNR-101 within 140 ms.',
    status: 'Pass',
  },
  {
    id: 'TC-08',
    module: 'Donor Response',
    title: 'Donor Accepts Matched Donation Request',
    testType: 'System',
    precondition: 'Request in Matched state assigned to DNR-101.',
    steps: '1. Log in as Donor DNR-101. 2. Click Accept Request.',
    expectedResult: 'Request transitions Matched -> Accepted; Hospital notified.',
    actualResult: 'State updated to Accepted; notification logged.',
    status: 'Pass',
  },
  {
    id: 'TC-09',
    module: 'State Machine',
    title: 'Prevent Invalid Transition from Cancelled to Fulfilled',
    testType: 'Unit',
    precondition: 'Request REQ-4077 is in Cancelled state.',
    steps: '1. Invoke fulfillRequest(REQ-4077) in RequestStateService.',
    expectedResult: 'Throws IllegalStateTransitionError; state remains Cancelled.',
    actualResult: 'IllegalStateTransitionError thrown; state unchanged.',
    status: 'Pass',
  },
  {
    id: 'TC-10',
    module: 'Blood Bank Inventory',
    title: 'Unit Reservation Decrements Available Stock Atomically',
    testType: 'Integration',
    precondition: 'INV-202 has 14 units available, 2 reserved.',
    steps: '1. Reserve 2 units of A+ Whole Blood for verified request.',
    expectedResult: 'Available updates to 12, Reserved updates to 4 inside single DB transaction.',
    actualResult: 'Available = 12, Reserved = 4; zero race condition.',
    status: 'Pass',
  },
  {
    id: 'TC-11',
    module: 'Donation Logging',
    title: 'Log Completed Donation Updates Donor History',
    testType: 'Integration',
    precondition: 'Donor DNR-102 completes donation at Central Red Cross Blood Centre.',
    steps: '1. Blood Bank submits donation log. 2. Inspect Donor profile.',
    expectedResult: 'Total donations increments from 4 to 5 and lastDonationDate updates.',
    actualResult: 'Total donations = 5; lastDonationDate updated.',
    status: 'Pass',
  },
  {
    id: 'TC-12',
    module: 'Notifications',
    title: 'Automated Alert Generation on Verified Match',
    testType: 'Integration',
    precondition: 'Request transitions to Matched.',
    steps: '1. Inspect Notification Log after match.',
    expectedResult: 'SMS and In-App notification entries created with request ID and timestamp.',
    actualResult: 'Notification entries NTF-901/902 recorded.',
    status: 'Pass',
  },
  {
    id: 'TC-13',
    module: 'Admin Analytics',
    title: 'Demand vs. Inventory Summary Report Accuracy',
    testType: 'System',
    precondition: 'Inventory and request tables populated.',
    steps: '1. Open Admin Analytics view. 2. Compare totals against raw ledger.',
    expectedResult: 'Total available units, fulfilled count, and near-expiry counts match ledger 100%.',
    actualResult: 'Exact reconciliation across all 8 blood groups.',
    status: 'Pass',
  },
];
