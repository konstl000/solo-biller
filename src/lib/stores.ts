import { writable, get, type Writable } from 'svelte/store';
import type { NewFile, DeletedObject, PropertyWithAccess } from './types';

const newFilesInner: NewFile[] = [];
const deletedObjectsInner: DeletedObject[] = [];
let selectedKeysInner: {[key: string]: string[]} = {};
let selectedMoneyLocaleInner: string = "en-US";


export const newFiles = writable(newFilesInner);
export const deletedObjects = writable(deletedObjectsInner);
export const selectedKeys = writable(selectedKeysInner);
export const selectedMoneyLocale = writable(selectedMoneyLocaleInner);



export const activeProperty: Writable<PropertyWithAccess | undefined> = writable(undefined);
activeProperty.subscribe((val)=>{
    if(val){
        localStorage.setItem("activeProperty", JSON.stringify(val));
    }
});

window.addEventListener('storage', () => {
    let localValue = localStorage.getItem("activeProperty");
    let storeValue = JSON.stringify(get(activeProperty));
    if (localValue && localValue != storeValue) {
        activeProperty.set(JSON.parse(localValue));
    }
});
export const activePropertyFactory = (): Writable<PropertyWithAccess | undefined> => {
    let localValue = localStorage.getItem("activeProperty");
    if(localValue && localValue != "undefined"){
        activeProperty.set(JSON.parse(localValue));
    }
    return activeProperty;
};


export const username: Writable<string> = writable("");

username.subscribe((val)=>{
    if(val){
        localStorage.setItem("username", val);
    }
});

window.addEventListener('storage', () => {
    let localValue = localStorage.getItem("username");
    let storeValue = get(username);
    if (localValue && localValue != storeValue) {
        username.set(localValue);
    }
});

export const usernameFactory = (): Writable<string> => {
    let localValue = localStorage.getItem("username");
    if(localValue && localValue != "undefined"){
        username.set(localValue);
    }
    return username;
};