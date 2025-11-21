import { OWNER_ROLES } from "./constants";
const COUNCIL_LEVELS = ["root", "manager", "council"];
const MANAGER_LEVELS = ["root", "manager"];
const OWNER_LEVELS = ["root", "manager", "council", "owner"];
const NOAUTH_PAGES = ["/login", "/imprint", "/signup/[token]"];

let confirmationButtonClicked = false;

export function isCouncilLevel(level: string): boolean {
    return COUNCIL_LEVELS.indexOf(level) != -1;
}

export function isManagerLevel(level: string): boolean {
    return MANAGER_LEVELS.indexOf(level) != -1;
}

export function isRootLevel(level: string): boolean {
    return level == "root";
}

export function isOwnerLevel(level: string): boolean {
    return OWNER_LEVELS.indexOf(level) != -1;
}

export function requireAuth(path: string) : boolean {
    return NOAUTH_PAGES.indexOf(path) == -1;
}

export function getDeleteConfirmationModal(message: string, targetDiv: HTMLDivElement, callback: CallableFunction) { 
    targetDiv.innerHTML='';
    let formats: ModalFormats = {
        root: ["rounded", "deleteConfirmationModal"],
        fill: ["text-red-600"],
        confirm: ["confirmDeleteButton"],
        cancel: ["cancelButton"]
    }
    let opts: ModalOptions = {
        targetDiv,
        message,
        callback,
        confirmButtonText: "confirm",
        closeButtonText: "cancel",
        formats,
        idPrefix: "confirmation"
    };
    let modal = createModal(opts);
    modal.showModal();
}

export function getConfirmationModal(message: string, targetDiv: HTMLDivElement, callback: CallableFunction) { 
    targetDiv.innerHTML='';
    let formats: ModalFormats = {
        root: ["rounded", "confirmationModal"],
        fill: ["text-orange-600"],
        confirm: ["confirmButton"],
        cancel: ["cancelButton"]
    }
    let opts: ModalOptions = {
        targetDiv,
        message,
        callback,
        confirmButtonText: "Ja",
        closeButtonText: "Abbrechen",
        formats,
        idPrefix: "confirmation"
    };
    let modal = createModal(opts);
    modal.showModal();
}

export function getOKModal(targetDiv: HTMLDivElement, message: string, closeAfter: number) { 
    targetDiv.innerHTML='';
    let formats: ModalFormats = {
        root: ["rounded", "okModal"],
        fill: ["text-green-600"],
        confirm: [],
        cancel: ["okButton"]
    }
    let opts: ModalOptions = {
        targetDiv,
        message,
        closeButtonText: "OK",
        formats,
        idPrefix: "notification"
    };
    let modal = createModal(opts);
    modal.showModal();
    setTimeout(()=>{
        modal.close();
    }, closeAfter);
}

export function getErrorModal(targetDiv: HTMLDivElement, message: string, closeAfter: number) { 
    targetDiv.innerHTML='';
    let formats: ModalFormats = {
        root: ["rounded", "errorModal"],
        fill: ["text-red-600"],
        confirm: [],
        cancel: ["errorButton"]
    }
    let opts: ModalOptions = {
        targetDiv,
        message,
        closeButtonText: "Verstanden",
        formats,
        idPrefix: "notification"
    };
    let modal = createModal(opts);
    modal.showModal();
    setTimeout(()=>{
        modal.close();
    }, closeAfter);
}

export function getInfoModal(targetDiv: HTMLDivElement, message: string, closeAfter: number) { 
    targetDiv.innerHTML='';
    let formats: ModalFormats = {
        root: ["rounded", "infoModal"],
        fill: ["text-lb-600"],
        confirm: [],
        cancel: ["infoButton"]
    }
    let opts: ModalOptions = {
        targetDiv,
        message,
        closeButtonText: "Verstanden",
        formats,
        idPrefix: "notification"
    };
    let modal = createModal(opts);
    modal.showModal();
    setTimeout(()=>{
        modal.close();
    }, closeAfter);
}

export function format(classes: string[], element: HTMLElement){
    classes.forEach((c)=>{
        element.classList.add(c);
    });
} 

export type ModalFormats = {
    root: string[],
    fill: string[],
    confirm: string[],
    cancel: string[]
}

export type ModalOptions = {
    targetDiv: HTMLElement,
    confirmButtonText?: string,
    closeButtonText: string,
    message: string,
    callback?: CallableFunction,
    formats: ModalFormats,
    idPrefix: string
}

export function createModal(opts: ModalOptions){
    let modalDialog = document.createElement("dialog");
    format(opts.formats.root, modalDialog);
    modalDialog.id = opts.idPrefix+"Dialog";
    let modalDialogDiv = document.createElement("div");
    let modalParagraph = document.createElement("p");
    format(opts.formats.fill, modalParagraph); 
    modalParagraph.innerHTML = opts.message;
    modalDialogDiv.appendChild(modalParagraph);
    let buttonDiv=document.createElement("div");
    let confirmButton = undefined;
    if(opts.confirmButtonText){
        confirmButton = document.createElement("button");
        confirmButton.innerHTML = opts.confirmButtonText;
        confirmButton.id = opts.idPrefix + 'ConfirmButton';
        format(opts.formats.confirm, confirmButton);
        buttonDiv.appendChild(confirmButton);
    }
    let closeButton = document.createElement("button");
    closeButton.innerHTML = opts.closeButtonText;
    closeButton.id = opts.idPrefix + 'CloseButton';
    format(opts.formats.cancel, closeButton);
    format(["tac"], buttonDiv);
    buttonDiv.appendChild(closeButton);
    modalDialog.appendChild(modalDialogDiv);
    modalDialog.appendChild(buttonDiv);
    opts.targetDiv.appendChild(modalDialog);
    closeButton.addEventListener("click", ()=>{
        modalDialog.close();
    });
    if(confirmButton){
        if(opts.callback){
            confirmButton.onclick = async () => {
                if (!confirmationButtonClicked) {
                    confirmationButtonClicked = true;
                    if(opts.callback){ //well I would assume that it is kinda sure that opts.callback is defined by TS does not think so
                        await opts!.callback();
                    }
                    modalDialog.close();
                    confirmationButtonClicked = false;
                }else{
                    console.log("be patient");
                }
            };
        }
    }
    return modalDialog;
}

export function showOK(message: string, duration=1000){
    getOKModal(document.getElementById("resultModal") as HTMLDivElement, message, duration);
}
export function showError(message: string, timeout: number = 5000){
    getErrorModal(document.getElementById("resultModal") as HTMLDivElement, message, timeout)
}

export function showInfo(message: string, timeout: number = 5000){
    getInfoModal(document.getElementById("resultModal") as HTMLDivElement, message, timeout)
}

export function capitalize(input: string) : string {
    try {
        return input[0].toUpperCase() + input.slice(1);
    } catch {
        return input;
    }
}

export function clone(input: any){
    return JSON.parse(JSON.stringify(input));
}

export function formatCategory(fullPath: string) : string {
    return fullPath.replace(/^C(R|S)-/, "").replaceAll("-", "/");
}

export function displayIfPresent(input: string | number | undefined | null) : string | number {
    return input ? input : "-";
}

export function showBool(value: boolean | undefined): string {
    return value ? "ja" : "nein";
}

export function close(id: string){
    (document.getElementById(id) as HTMLDialogElement).close();
}

export function formatMoney(amount: string, locale: string = 'en-US', factor: number = 1): string {
    if(amount == ""){
        return "-";
    }
    return formatMoneyInner(parseFloat(amount) * factor, locale);
}
export function formatNumber (value: number, locale: string = "en-US") : string {
    let rounded = Math.round(value * 100) / 100;
    return new Intl.NumberFormat(locale, { /*style: 'currency', currency: 'EUR'*/}).format(
        rounded,
    );
}
export function formatMoneyInner(amount: number, locale: string = 'en-US'): string {
    return new Intl.NumberFormat(locale, { minimumFractionDigits: 2/*style: 'currency', currency: 'EUR'*/}).format(
        amount,
    );
}

export function getColorFromVec(vec: number[]) : string {
    if (vec.length < 3) {
        return "#fff";
    }
    let res = "#";
    for(let i=0; i<3; i++){
        let curr = vec[i].toString(16);
        if (curr.length == 1){
            curr = "0" + curr;
        }
        res += curr;
    }
    return res;
}

function getBorderColors(first: number, second: number) : string[] {
    let res: string[] = [];
    for (let i = 0; i<3; i++){
        let color: number[] = [];
        for(let j = 0; j < 3; j++) {
            if(second == 255 && j != i && i == 2){
                color[j] = 128; // avoid #ffff00
            } else {
                color[j] = i == j ? first : second;
            }
        }
        res.push(getColorFromVec(color));
    }
    return res;
}

export function getColors(len: number, inverted: boolean): string[] {
    if(len < 2) {
        return inverted ? ["#ff0000"] : ["00ff00"];
    }
    let res: string[] = ["#000000"];
    res = res.concat(getBorderColors(255, 0));;
    let blocks = Math.max(0, Math.ceil((len - 7) / 6)); //2
    let step = Math.floor(255/(blocks +1)); 
    let actuallyNeeded = len - 7;
    let cnt = 1;
    outer:
    for (let b = 0; b < blocks; b++) {
        let color: number[] = [];
        let varComponent = (b +1) * step;
        let opts = [Math.min(255, 2 * varComponent), varComponent, 0];
        for (let i=0; i<3; i++){
            for (let j=0; j<2; j++){
                let subopts = opts.toSpliced(i, 1);
                let color: number[] = [];
                color.push(opts[i]);
                color.push(subopts[j]);
                color.push(subopts[1-j]);
                res.push(getColorFromVec(color));
                if(cnt == actuallyNeeded){
                    break outer;
                }
                cnt++;
            }
        }
    }
    res = res.concat(getBorderColors(0, 255));
    return res;
}

export function ifNotEmpty(value: string | undefined) : string | undefined {
    return value == "" ? undefined: value;
}

export function showPossible(value: any): any {
    if(!value){
        return "";
    } else {
        return value;
    }
}

export function removeEmpty(input: string[]) {
    for(let i=0; i< input.length; i++){
        if (!input[i]) {
            input.splice(i, 1);
        }
    }
}

export function urlSafeEncode(input: string): string {
    const REP: {[key:string]: string} = {
        "+": "-",
        "/": "_",
        "=": "",
    };
    return btoa(input).replaceAll(/[\+\/\=]/g, (c)=>{return REP[c]});
}

export function urlSafeDecode(input: string): string {
    const REP: {[key:string]: string} = {
        "-": "+",
        "_": "/",
    };
    return atob(input.replaceAll(/[_\-]/g, (c)=>{return REP[c]}));
}

function getBackoffFactor(attempt: number): number {
    return Math.pow(2, attempt);
}

export async function retryWrapper(fn: Function, attemptsLeft = 1, currentAttempt = 0): Promise<boolean> {
    return new Promise(async (resolve, reject) => {
        if(attemptsLeft == 0){
            reject(false);
        } else {
            let res = await fn();
            if(!res){
                setTimeout(()=>{retryWrapper(fn, attemptsLeft - 1, currentAttempt + 1).catch((e)=>{
                    reject(false);
                })}, 200 * getBackoffFactor(currentAttempt));
            } else {
                resolve(true);
            }
        }
    });
}

export function formatDate(date: string, locale = "en-US"): string {
    if(locale=="en-US"){
        return date;
    } else {
        return (new Date(date)).toLocaleString(locale);
    }
};

export function addSlashIfNeeded(input: string) : string {
    if(!input.startsWith("/")){
        return "/" + input;
    }
    return input;
}

export function formatIban(input: string) : string {
    if(input[4] == " "){
        return input;
    }
    let re = new RegExp(".{1,4}", "g");
    return input.match(re)?.join(" ") ?? "";
}

export function displayAccessLevel(level: string): string {
    try {
        return OWNER_ROLES[level];
    } catch(e){
        return "Eindringling";
    }
}