export const LEVEL_URI = "level";
export const OWNER_URI = "owners";
export const MANAGER_URI = "managers";
export const DOC_URI = "documents";
export const EDIT_DOC_URI = "edit-document"; 
export const DELETE_DOC_URI =  "delete-document";
export const MP_UPLOAD_URI: string = "documents/mpupload";
export const FINALIZE_MP_UPLOAD_URI: string = "documents/finalize";
export const MAX_PARTS_PER_UPLOAD = 10000;
export const MFA_URI = "mfa";
export const ENABLE_SIGNUP_URI = "enable-signup";
export const SIGNUP_URI = "signup";
export const SIGNUP_PREFLIGHT_URI = "signup-check";
export const EMAIL_URI = "emails";
export const CATEGORY_URI = "categories";
export const DELETE_CATEGORY_URI = "delete-category";
export const TRANSACTION_URI = "transactions";
export const PUT_TRANSACTION_URI = "put-transaction";
export const SPLIT_TRANSACTION_URI = "split-transaction";
export const BALANCE_URI = "balance"
export const RULE_URI: string = "rules";
export const DELETE_RULE_URI: string = "delete-rule";
export const VALIDATE_RULE_URI: string = "validate-rule";
export const USERNAME_BLOCKED="UsernameBlocked";
export const CREDITOR_ID_URI = "creditor-id";
export const SYNC_URI = "sync";
export const NUMBER_OF_UNITS_URI = "number-of-units";
export const CHECKS_URI = "checks";
export const DAY = 3600 * 24;
export const MULTIPART_FROM: number = 10000000; //10MB
export const GET_TRANSACTION_URI: string =  "get-transaction";
export const COMMON_CHARGE_URI: string = "common-charge";
export const PUT_COMMON_CHARGE_URI: string = "put-common-charge";
export const DELETE_COMMON_CHARGE_URI: string = "delete-common-charge";
export const DIMENSIONS_URI: string = "dimensions";
export const DECISIONS_URI: string = "decisions";
export const DELETE_DECISION_URI: string  = "delete-decision";
export const ANNOUNCEMENTS_URI: string = "announcements";
export const DELETE_ANNOUNCEMENT_URI: string = "delete-announcement";
export const SECRET_URI = "secrets";
export const DELETE_SECRET_URI = "delete-secret";
export const NEWS_URI: string = "news";
export const CORRECTIONS_URI: string = "corrections";
export const DELETE_CORRECTIONS_URI = "delete-corrections";
export const DISTRIBUTIONS_URI = "distributions";
export const BILLING_URI = "billing";
export const BILLING_START_URI = "billing-start";
export const PROPERTY_INFO_URI = "property-info";
export const PROPERTIES_URI = "properties";
export const GROUPS_WITH_ACCESS_URI = "groups-access";
export const ACCESS_URI = "access";
export const VIRTUAL_TRANSACTION_TYPE: number = -2147483648;
export const RIDICULOUS_YEAR = "99999999999";
export const FLOAT_ERROR = 0.001;
export const RECIPIENT_TYPES = {
    Root: "Admin",
    Managers: "Verwalter",
    Councils: "Beiräte",
    Owners: "Eigentümer",
    Everyone: "Alle",
    Handpicked: "Wählen",
    Custom: "Benutzerdefiniert",
};

export const SEPA_FIELDS = {
    debtorName: "Name des Zahnlungspflichtigen",
    mandateReference: "Mandatsreferenz",
    sepaSignedOn: "Mandat unterschrieben am"
};

export const OWNER_ROLES: {[key: string]: string} =  { 
    "Nobody": "Keine", 
    "Owner": "Eigentümer",
    "Council": "Beirat",
    "Manager": "Verwalter",
    "Root": "Admin"
};

export const MIN_SEARCH_LENGTH=3;

export const ACCOUNT_TYPES: {[key: string]: string} = {
    KONTOKORRENT: "Hausgeld",
    TAGESGELD: "Rücklagen",
    VKONTOKORRENT: "Imaginär",
    VTAGESGELD: "Imaginär",
    VKORREKTUR: "Korrektur (Imaginär)",
};

export const TRANSACTION_IMPORT_ERRORS: {[key: number]: string} = {
    0: "Inkorrekte IBAN",
    1: "Inkorrekte BIC",
    2: "Inkorrekte Gläubiger ID",
    255: "Korrigierte IBAN",
    254: "Korrigierte BIC",
    253: "Korrigierte Gläubiger ID",
};

export const CORRECTION_TYPES: string[] = ["KORREKTUR", "SONDERFALL"];

export const passwordRules = "- Minimale Länge: 8 Zeichen <br/>\
- Mindestens ein Großbuchstabe <br/> - Mindestens ein Kleinbuchstabe<br/>\
- Mindestens eine Zahl <br/>\
- Mindestens ein Sonderzeichen aus der Reihe: ^ $ * . [ ] { } ( ) ? - \" ! @ # % & / \ , > < ' : ; | _ ~ ` + = <br/>\
Beispiele für <u>gültige</u> Passwörter (bitte denken Sie sich ein eigenes aus oder nutzen Sie eine App wie <a href='https://keepassxc.org/' target='_blank'>KeePassXC</a>):<br/>\
- P@ssw0rt <br/>\
- Yn5IILFmE5cxovdGtBtKAz6rwas/Okc1AUXQUjmryNM=<br/>\
Beispiele für <u>ungültige</u> Passwörter: <br/>\
- passwort (keine Ziffern, Großbuchtstaben und Sonderzeichen)<br/>\
- $123a (zu kurz)<br/>\
";

export const EUR="&#8364;";

export const distributionTypeMapper: {[key: number]: string} = {
    0: "Fläche",
    1: "Einheit",
    2: "Benutzerdefiniert",
    10: "Einzel",
};