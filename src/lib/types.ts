export type SimpleResponse = {
    message: string,
};

export type NumericResponse = {
    result: number,
};

export enum APIMethod {
    post = "POST",
    patch = "PATCH",
    get = "GET",
    put = "PUT",
};

export type APIResponse<T> = {
    statusCode: number,
    body?: T
};

export type VecResponse<T> = {
    items: T[]
};

export type ApartmentOwner = {
    propertyId: string,
    id?: string,
    unit: string,
    lastNames: string[],
    sex: string,
    firstNames: string[],
    addresses: string[],
    eMails: string[],
    phoneNumbers: string[],
    mailOk: boolean,
    sepaOk: boolean,
    role: string,
    position: string,
    comments?: string,
    additional?: string,
    company?: string,
    username?: string,
    token?: string,
    tokenTtl?: number,
    iban?: string,
    bic?: string,
    sepaSignedOn?: string,
    mandateReference?: string,
    debtorName?: string,
    mandateKey?: string,
    hidden?: boolean,
    billRecipient: boolean,
};

export type Manager = {
    lastNames: string[],
    firstNames: string[],
    username?: string,
    role: string,
    position: string,
    hidden?: boolean,
};

export type S3Object = {
    key: string,
    size?: number,
    lastModified?: number,
};

export type Secret = {
    propertyId: string,
    key: string,
    custom: KVPair[],
    username?: string,
    password?: string,
    totp?: string,
};

export type  PseudoFSObject = S3Object | Secret;

/*
export interface PseudoFSObject {
    key: string,
}
*/

export type PseudoPath<T> = {
    object?: T,
    subs: {[key: string]: PseudoPath<T>},
    fullPath?: string,
};

export type PseudoFS<T> = {
    root: PseudoPath<T>,
    keys: string[],
};

export type S3SignRequest = {
    write: boolean,
    key?: string,
    bkey?: string,
    expiresIn?: number,
};

export type SignedUrlResponse = {
    url: string,
    expiresIn: number,
};

export type MFAResponse = {
    session?: string,
    secretCode?: string, 
};

export type MFAVerification = {
    session?: string,
    userCode: string,
    deviceName?: string
};

export type EnableSignupRequest = {
    propertyId: string,
    id: string,
};

export type EmailRequest = {
    propertyId: string,
    attachments: string[],
    specificAttachmentFolders: string[],
    text: string,
    subject: string,
    afterSignature?: string,
    recipients: string,
    handpickedRecipients?: string[], 
    customRecipients?: string[],
    formalInvitation: boolean,
    template: boolean,
    testMode: boolean,
};

export type SignupPageData = {
    token: string,
    takenUsernames: string[]
};

export type SignupRequest = {
    token: string,
    username: string,
    password: string,
};

export type SignupPreflightRequest = {
    token: string,
};

export type MPUploadRequest = {
    key: string,
    numParts: number,
};

export type Part = {
    url: string,
    number: number
};

export type MPUpload = {
    uploadId: string,
    parts: Part[],
};

export type UploadedPart = {
    partNumber: number,
    eTag: string,
};

export type FinalizedMPUpload = {
    uploadId: string,
    parts: UploadedPart[],
    key: string
};

export type NewFile = {
    name: string,
    path: string,
    size: number,
};

export type DeletedObject = {
    name: string,
    path: string,
};

export type MonthlyRate = {
    part: string,
    sort: string,
    type: string,
    value: number
}

export type CategoryState = {
    count: number,
    path: number[],
};

export type Category = {
    propertyId: string,
    name: string,
    subcategories: Category[];
    description?: string,
    apportionable: boolean,
    billable: boolean,
    distributionType: number,
    distributor?: string,
    displayName?: string,
    fullPath: string,
    taxGroup?: string,
    id?: string,
};
export type CategoryInput = {
    propertyId: string,
    name: string,
    description?: string,
    fullPath: string,
    apportionable: boolean,
    billable: boolean,
    distributionType: number,
    displayName?: string,
    distributor?: string,
    taxGroup?: string,
    id?: string,
};

export type Rule = {
    propertyId: string,
    type: number,
    rule: string,
    result?: string,
    target?: string,
    documents?: string[],
    description?: string,
    part?: string,
    sort?: string,
};

export type RuleRow = {
    target: string,
    operator: string,
    value: string,
    joiner?: string,
    specialsLeft: string[],
    closeParenthesis: string,
};

export type PrimaryKey = {
    part: string,
    sort: string,
};

export type AccountBalance = {
    part: string,
    sort: string,
    date: string,
    balances: {[key: string]: string}
}

export type Transaction = {
    propertyId: string,
    part: string,
    sort: string,
    accountType: string,
    externalId?: string,
    datetime: string, //"2024-07-25T22:00:00Z"
    amount: string,
    description?: string,
    otherPartyName?: string,
    currencyCodeIsoAlpha?: string,
    amountEuro: string,
    laborCosts?: string,
    categoryPath?: string,
    type?: string,
    repeating: boolean,
    valuta: number,
    otherPartyBic?: string, //BIC
    otherPartyIban?: string,
    endToEndReference?: string,
    mandateReference?: string,
    creditorId?: string,
    bankIssuedId?: string,
    accountId?: string,
    key?: string,
    balanceBefore?: string,
    balanceAfter?: string,
    externalReference?: string,
    bookingText?: string,
    accountIban: string,
    numberOfBookings?: number,
    collectiveTransaction: boolean,
    syncSessionId?: string,
    tentative: boolean,
    importType: number,
    modifiedBy?: string,
    modifiedAt?: number,
    billingYear?: number,
    paidBy?: string,
    linkedDocuments?: string[], //path to the doc in S3
    linkedTransactions: PrimaryKey[],
    linkedBy?: string, //the username who linked the doc
    comment?: string,
    confidence?: number,
    errors?: number[],
    unit?: string,
    billLabel?: string,
}

export type SimplifiedTransaction = {
    part: string,
    sort: string,
    propertyId: string,
    accountType: string,
    datetime: string, //"2024-07-25T22:00:00Z"
    amount: number,
    description?: string,
    otherPartyName?: string,
    currencyCodeIsoAlpha?: string,
    amountEuro: number,
    categoryPath?: string,
    repeating: boolean,
    valuta: number,
    otherPartyBic?: string, //BIC
    otherPartyIban?: string,
    mandateReference?: string,
    creditorId?: string,
    balanceBefore: number,
    accountIban: string,
    collectiveTransaction: boolean,
    tentative: boolean,
    importType: number,
    comment?: string,
}

export type TransactionSearchRequest = {
    propertyId: string,
    category?: string,
    datePrefix?: string,
    startDate?: string,
    endDate?: string,
    accountType: string,
    noSubcategories?: boolean,
    useBillingYears?: boolean,
    removeReserves?: boolean,
};

export enum DateType {
    year = "year",
    month = "month",
    day   = "day",
};

export type SyncRequest = {
    propertyId: string,
    bank: string,
    days: number,
};

export type LinkedDocument = {
    key: string,
    source?: string,
    copy?: boolean,
}

export type TransactionPatch = {
//not every aspect of a transaction should be updateable manually
    part: string,
    sort: string,
    categoryPath?: string,
    linkedDocuments?: LinkedDocument[],
    paidBy?: string,
    comment?: string,
    billingYear?: number,
    laborCosts?: number,
    description?: string,
    otherPartyName?: string,
    otherPartyBic?: string, //BIC
    otherPartyIban?: string,
    mandateReference?: string,
    unit?: string,
    billLabel?: string,
    creditorId?: string,
    overrideErrors?: boolean,
}

export type LinkedDoc = {
    obj: S3Object,
    newPath: string,
    copy?: boolean,
}

export type VirtualTransaction = {
    propertyId: string,
    amount: number,
    categoryPath: string,
    linkedDocuments?: LinkedDocument[],
    selected?: LinkedDoc[],
    billingYear?: number,
    comment?: string,
    billLabel?: string,
    type?: string,
    unit?: string, 
};

export type TransactionSplitRequest = {
    parent: PrimaryKey,
    fragments: VirtualTransaction[],
}

export type CachedDate = {
    year?: string,
    month?: string,
    day?: string,
};

export type SearchResult = {
    input: TransactionSearchRequest,
    transactions: Transaction[],
    laborCosts: number,
    aptDistribution: {[key: string]: number},
    total: number,
    yearDistribution: {[key: string]: number},
};

export type GroupedAmounts = {[key: string]: {[key: string]: number}};

export type FormattedGroupedAmountsEntry = {
    name: string,
    data: number[]
};

export type FormattedGroupedAmounts = {
    dates: string[],
    data: FormattedGroupedAmountsEntry[],
    inverted: boolean,
};

export type ErrorResponse = {
    error?: string,
    message?: string,
};

export type CheckRequest = {
    propertyId: string;
    date: string,
};

export type RefreshedResult<T> = {
    res: T,
    data?: MainPageData,
}

export type RecordingProperties = {
    numberOfChannels: number,
    sampleRate: number,
    maxFrameCount: number
};

export type MessageDataType = {
    message: string,
    buffer: Array<Float32Array>,
    recordingLength: number
};

export type CommonCharge = {
    propertyId: string,
    unit: string,
    validFrom: string,
    validTo?: string,
    amount: string,
    attachedDocuments: string[],
    part?: string,
    sort?: string,
};

export type CommonChargeSubmission = {
    propertyId: string,
    unit: string,
    validFrom: string,
    validTo?: string,
    attachedDocuments: string[],
    amount: number, 
    part?: string,
    sort?: string,
};

export type CommonChargeRequest = {
    propertyId: string,
    unit?: string,
    date?: string,
};

export type Deviation = {
    unit: string,
    expected: string,
    found: string,
}

export type CheckResult = {
    failedUnits: string[],
    deviatingUnits: Deviation[],
    expected: string,
    found: string,
    numberOfUnits: number,
};

export type DocumentEditRequest = {
    key: string,
    source: string,
    copy?: boolean,
};

export type DocumentDeleteRequest = { 
    key: string,
};

export type DeleteSecretRequest = {
    key: string,
    propertyId: string,
};

export type Dimensions = {
    areas: {[key: string]: number},
    total: number,
    reserveGoalAmount: string,
    reserveGoalTimePeriod: number,
    year: string,
};

export type Change = {
    text: string,
    reason?: string,
    date: string,
}

export type Version = {
    by: string,
    at: string,
};

export type Votes = {
    pro: number,
    contra: number,
    withheld: number,
};

export type Meeting = {
    location: string,
    isRegular: boolean,
    linkedDocuments: string[], 
};

export type Court = {
    name: string,
    order: string,
};

export type Decision = {
    propertyId: string,
    id?: string,
    date: string,
    meeting?: Meeting, 
    court?: Court,
    top: string,
    title: string,
    text: string,
    votes: Votes,
    result: string,
    isPositive: boolean,
    reportedOn: string,
    implementedOn?: string,
    comments?: string,
    appealed: Version[],
    changes: Change[],
    modified: Version[],
    linkedDocuments: string[],
};

export type Announcement = {
    propertyId: string,
    id?: string,
    date?: string,
    subscribers: string,
    level: string,
    title: string,
    text: string,
    ttlLeft: number,
};

export type NewFileNews = {
    propertyId: string,
    id?: string,
    deleted?: boolean,
    key: string,
    date: string,
    movedFrom: string,
    ttlLeft: number,
};

export type News = {
    announcements: Announcement[],
    newFiles: NewFileNews[],
};
export type KVPair = {
    key: string,
    value: string,
};

export enum FragmentMode {
    split = 0,
    correction = 1,
};

export type CorrectionRequest = {
    virtuals: VirtualTransaction[],
};

export type DeleteCorrectionsResponse = {
    deleted: PrimaryKey[],
    failed: PrimaryKey[],
};

export type Distribution = {
    propertyId: string,
    distributor: string,
    categoryPath: string,
    year: string,
    unit: string,
    value: number,
    comment?: string,
};

export type DistributionRead = {
    propertyId: string,
    distributor: string,
    categoryPath: string,
    year: string,
    unit: string,
    value: string,
    comment?: string,
};

export type PutDistributionsRequest = {
    distributions: Distribution[],
};

export type ProcessedBillingGroup = {
    categoryId: string,
    text: string,
    singleText?: string,
    entries: BillingGroupEntry[],
    total: string,
};

export type BillingGroupEntry = {
    name: string,
    value: string,
};

export type BillEntry = {
    category: string,
    name: string,
    totalAmount: string,
    unitAmount: string,
    totalUnits: string,
    totalLaborCosts: string,
    unitLaborCosts: string,
    particularUnits: string,
    distributionType: number,
    apportionable: boolean,
    estimationBasedOn?: number | null,
    taxGroup?: string | null, 
    addendum: ProcessedBillingGroup[],
};

export type SimplifiedOwner = {
    lastNames: string[],
    firstNames: string[],
    addresses: string[],
    company?: string,
};

export type Bill = {
    unit: string,
    owners: SimplifiedOwner[],
    totalArea: number,
    unitArea: number,
    entries: BillEntry[],
    totalApportionable: string,
    totalApportionableNonRelevant: string,
    totalNonApportionable: string,
    totalNonApportionableNonRelevant: string,
    totalApportionableLaborCosts: string,
    totalNonApportionableLaborCosts: string,
    totalApportionableLaborCostsNonRelevant: string,
    totalNonApportionableLaborCostsNonRelevant: string,
    apportionableLaborCostsByGroups: {[key: string]: string},
    nonApportionableLaborCostsByGroups: {[key: string]: string},
    apportionableLaborCostsByGroupsNonRelevant: {[key: string]: string},
    nonApportionableLaborCostsByGroupsNonRelevant: {[key: string]: string},
    apportionableLaborCostCats: number,
    nonApportionableLaborCostCats: number,
    totalExpenses: string,
    totalLaborCosts: string,
    totalLaborCostsNonRelevant: string,
    commonCharges: string,
    balance: string,
};

export type BillCollection = {
    totalExpenses: string,
    totalApportionable: string,
    totalNonApportionable: string,
    totalApportionableLaborCosts: string,
    totalNonApportionableLaborCosts: string,
    totalLaborCosts: string,
    calcTotalExpenses: string,
    calcTotalApportionable: string,
    calcTotalNonApportionable: string,
    apportionableLaborCostsByGroups: {[key: string]: string},
    nonApportionableLaborCostsByGroups: {[key: string]: string},
    calcTotalBalance: string,
    commonCharges: string,
    balance: string,
    bills: Bill[],
    tentative: boolean,
};

export type BillRequest = {
    propertyId: string,
    billingYear: string,
    unit?: string,
};

export type PropertyInfo = {
    shortName: string,
    address: string,
    fullName: string,
    propertyId: string,
};

export interface HandleObjectArgs {
    obj?: PseudoFSObject,
    operation: string,
};

export type Property = {
    id?: string,
    address: string,
    name: string,
    comments?: string,
    deactivated: boolean,
    managersGroup?: string,
    councilsGroup?: string,
    ownersGroup?: string,  
};

export enum AccessLevel {
    Root = 0,
    Manager = 1,
    Council = 2,
    Owner = 100,
    Nobody = 255,
};

export type PropertyWithAccess = {
    id: string,
    name: string,
    level: string,
};

export type CompositeId = {
    propertyId: string,
    id: string,
};

export type AccessRules = {
    group: string,
    description?: string,
    isRoot: boolean,
    levels: {[key: string]: AccessLevel},
};

export type ProcessedBudgetEntry = {
    category?: string,
    displayName: string,
    totalAmount: string,
    unitAmount: string,
    totalUnits: string,
    particularUnits: string,
    distributionType: number,
    apportionable: boolean,
};

export type Budget = {
    unit: string,
    owners: SimplifiedOwner[],
    totalArea: number,
    unitArea: number,
    entries: ProcessedBudgetEntry[],
    totalApportionable: string,
    totalNonApportionable: string,
    totalExpenses: string,
    unitReserves: string,
    unitTotal: string,
    unitReservesMonth: string,
    unitExpensesMonth: string,
    unitTotalMonth: string,
};

export type BudgetCollection = {
    budgets: Budget[],
    totalReserves: string,
    totalReservesMonth: string,
    totalApportionable: string,
    totalNonApportionable: string,
    totalExpenses: string,
    totalExpensesMonth: string,
    calcTotalExpenses: string,
    calcTotalApportionable: string,
    calcTotalNonApportionable: string,
    grandTotal: string,
    grandTotalMonth: string,
};
