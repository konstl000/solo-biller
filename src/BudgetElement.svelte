<style>
    .wideTable {
        width: 100%;
    }
    .pos {
        width: 5%;
    }
    .name {
        width: 44%;
    }
    .totalAmount {
        width: 10%;
    }
    .totalUnits {
        width: 10%;
    }
    .particularUnits {
        width: 10%;
    }
    .distributionType {
        width: 10%;
    }
    .unitAmount {
        width: 10%;
    }
    th {
        text-align: left;
    }
    td {
        text-align: left;
    }
    h2 {
        font-size: 1.5rem;
        font-weight: 600;
    }
    .sum {
        font-weight: 600;
    }
    .budHeader {
        margin-top: 1rem;
        width: 100%;
    }
    .to {
        width: 50%;
        min-width: 50%;
        text-align: left;
        border: none;
    }
    .from {
        width: 50%;
        min-width: 50%;
        text-align: right;
        border: none;
    }
    .fromInner {
        display: inline-flex;
        float:right;
        right: 0px;
        top: 0px;
        text-align: left;
        width: fit-content;
    }
    .unit {
        text-align: right;
        font-weight: 500;
        font-size: 1.2rem;
    }
    .liabilityWaiver {
        margin-top: 2rem;
    }
    @media print {
        .pos {
            width: 5%;
        }
        .name {
            width: 31%;
        }
        .totalAmount {
            width: 12%;
        }
        .totalUnits {
            width: 12%;
        }
        .particularUnits {
            width: 12%;
        }
        .distributionType {
            width: 10%;
        }
        .unitAmount {
            width: 15%;
        }
    }
</style>

<script lang="ts">
    import type { BudgetCollection, Budget, ProcessedBudgetEntry, PropertyInfo, SimplifiedOwner } from "$lib/types";
    import { formatNumber } from "$lib/common";
    import { distributionTypeMapper } from "$lib/constants"; 
    import { formatMoney } from "$lib/common";
    import { selectedMoneyLocale } from "$lib/stores";
    import { EUR } from "$lib/constants";
    import ExcelExport from "./ExcelExport.svelte";
    interface Props {
        budgetCollection?: BudgetCollection,
        year: string,
        uid: string,
        factor: number,
        propertyInfo?: PropertyInfo,
        forceSelectedUnit?: string,
        addressIndex: number,
    };
    let  {
        budgetCollection,
        year,
        uid,
        factor,
        propertyInfo,
        forceSelectedUnit,
        addressIndex
    }: Props = $props();
    let renderApportionables = $state(0);
    let renderNonApportionables = $state(0);
    let renderSummary = $state(0);
    let renderTo = $state(0);
    let selectedAddress: string = $state("");
    let groupedOwners: {[key: string] : {[key: string] : string[]}} = $state({});
    function getUnits() : string [] {
        return budgetCollection?.budgets.map((bud: Budget) => {
            return bud.unit;
        }).toSorted((a: string, b:string) => {
            try {
                let ai = parseInt(a);
                let bi = parseInt(b);
                return ai - bi;
            } catch(e){
                if(a>b){
                    return 1;
                } else {
                    return -1;
                }
            }
        }) ?? [];
    }
    let selectedUnit = $state(forceSelectedUnit ? forceSelectedUnit : (getUnits()[0] ?? "1"));

    function getBudget() : Budget | undefined {
        return budgetCollection?.budgets.find((b: Budget) => {
            return b.unit == selectedUnit;
        });
    }
    let bud: Budget | undefined = $state(undefined);
    let apportionables: ProcessedBudgetEntry[] = $state([]);
    let nonApportionables: ProcessedBudgetEntry[] = $state([]);
    function getNumberFromCat(e: ProcessedBudgetEntry) : number {
        try {
        return parseInt((e.category ?? "").split("-")[1].split("_")[0]);
        } catch(e){
            return 100500;
        }
    }
    function updateBudget(){
        bud = getBudget();
        apportionables = [];
        nonApportionables = [];
        
        bud?.entries.forEach((e)=>{
            if(parseFloat(e.totalAmount)){
                if(e.apportionable) {
                    apportionables.push(e);
                } else {
                    nonApportionables.push(e);
                }
            }
        });
        apportionables.sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
        });
        nonApportionables.sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
        });
        getGreetings();
        selectedAddress = Object.keys(groupedOwners)[addressIndex];
        renderTo++;
        renderApportionables++;
        renderNonApportionables++;
    }

    function getTotalUnits(entry: ProcessedBudgetEntry) : string {
        switch(entry.distributionType){
            case 0:
                return formatNumber(parseFloat(entry.totalUnits), $selectedMoneyLocale) + " m<sup>2</sup>";
            break;
            case 1:
                return entry.totalUnits;
            break;
            case 2:
                return entry.particularUnits;
            break;
            default:
                return ""
        }
    }
    function getParticularUnits(entry: ProcessedBudgetEntry) : string {
        switch(entry.distributionType){
            case 0:
                return formatNumber(parseFloat(entry.particularUnits), $selectedMoneyLocale) + " m<sup>2</sup>";
            break;
            case 1:
                return entry.particularUnits;
            break;
            case 2:
                return entry.particularUnits;
            break;
            default:
                return ""
        }
    }
    function handleChange(){
        renderApportionables++;
        renderNonApportionables++;
        renderSummary++;
    }
    function getGreetings() {
        groupedOwners = {};
        bud?.owners.forEach((o: SimplifiedOwner) => {
            let currentGroup = groupedOwners[o.addresses[0]] ?? {};
            let lastNames = o.lastNames.join(" ");
            let firstNames = currentGroup[lastNames] ?? [];
            firstNames.push(o.firstNames.join(" "));
            currentGroup[lastNames] = firstNames;
            groupedOwners[o.addresses[0]] = currentGroup;
        });
    }  
    function updateAddress(){
        renderTo++;
    }
    function stringifyNames(names: {[key: string] : string[]}) : string {
        let fullNames: string[] = [];
        for(let name in names){
            fullNames.push(names[name].join(" und ") + " " + name);
        };
        return fullNames.join(" und ");
    }
    updateBudget();
</script>

{#if budgetCollection}
    <div class="noprint">
    <div class="unitSelector">
        <label for="{uid}unitSelector">Wohneinheit</label>
        <select id="{uid}unitSelector" bind:value={selectedUnit} onchange={updateBudget}>
            {#each getUnits() as unit}
            <option value={unit}>{unit}</option>
            {/each}
        </select>
    </div>
    <div class="addressSelector">
        <label for="{uid}addressSelector">Adressat</label>
        <select id="{uid}addressSelector" bind:value={selectedAddress} onchange={updateAddress}>
            {#each Object.keys(groupedOwners) as address}
            <option value={address}>{address}</option>
            {/each}
        </select>
    </div>
    </div>
    <div id="bud" class="bill">
    {#if propertyInfo}
        <table class="budHeader">
            <tbody>
            <tr>
                {#key renderTo}
                <td class="to">
                    An<br>
                    {stringifyNames(groupedOwners[selectedAddress])} <br>
                    {selectedAddress}
                </td>
                {/key}
                <td class="from">
                    <div class="fromInner">
                    Von<br>
                    {propertyInfo.shortName}<br>
                    {propertyInfo.address}
                    </div>
                </td>
            </tr>
            </tbody>
        </table>
    {/if}
    {#if bud}
        <h1>Wirtschaftsplan {year}</h1>
        <div class="unit">Wohnungsnummer {bud?.unit}</div>
        <div class="samePage">
        <h2>Umlagefähige Betriebskosten</h2>
        <ExcelExport sourceTable="apportionableTable" />
        <table class="wideTable border" id="apportionableTable">
        <thead class="budEntry">
            <tr>
            <th class="pos border">Pos.</th>
            <th class="name border">Bezeichnung</th>
            <th class="totalAmount border">Gesamtsumme</th>
            <th class="totalUnits border">Anteil Gesamt</th>
            <th class="particularUnits border">Ihr Anteil</th>
            <th class="distributionType border">Abrechnungsart</th>
            <th class="unitAmount border">Ihr Kostenanteil</th>
            </tr>
        </thead>
        <tbody>
        {#key renderApportionables}
            {#each apportionables as entry, i}
                <tr class="budEntry">
                    <td class="pos border">{i+1}</td>
                    <td class="name border">{@html entry.displayName}
                    </td>
                    <td class="totalAmount border">{formatMoney(entry.totalAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                    <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                    <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                    <td class="unitAmount border">{formatMoney(entry.unitAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
            {/each}
            <tr class="budEntry sum">
                <td class="pos border"></td>
                <td class="name border">Summe umlagefähige Betriebskosten</td>
                <td class="totalAmount border">{formatMoney(budgetCollection.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits border"></td>
                <td class="particularUnits border"></td>
                <td class="distributionType border">Gemischt</td>
                <td class="unitAmount border">{formatMoney(bud.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
        {/key}
        </tbody>
        </table>
        </div>
        <div class="samePage">
        <h2>Nichtumlagefähige Nebenkosten</h2>
        <ExcelExport sourceTable="nonApportionableTable" />
        <table class="wideTable" id ="nonApportionableTable">
        <tbody>
        {#key renderNonApportionables}
            {#each nonApportionables as entry, i}
                <tr class="budEntry">
                    <td class="pos border">{i + apportionables.length + 1}</td>
                    <td class="name border">{@html entry.displayName}
                    </td>
                    <td class="totalAmount border">{formatMoney(entry.totalAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                    <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                    <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                    <td class="unitAmount border">{formatMoney(entry.unitAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
            {/each}
            <tr class="budEntry sum">
                <td class="pos border"></td>
                <td class="name border">Summe nichtumlagefähige Nebenkosten</td>
                <td class="totalAmount border">{formatMoney(budgetCollection.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits border"></td>
                <td class="particularUnits border"></td>
                <td class="distributionType border">Gemischt</td>
                <td class="unitAmount border">{formatMoney(bud.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
        {/key}
        </tbody>
        </table>
        </div>
        <div class="samePage">
        <h2>Gesamtübersicht</h2>
        {#key renderSummary}
            <ExcelExport sourceTable="budSummary" />
            <table class="wideTable" id="budSummary">
                <tbody>
                <tr class="budEntry">
                    <td class="pos border"></td>
                    <td class="name border">Summe umlagefähige Nebenkosten</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry">
                    <td class="pos border"></td>
                    <td class="name border">Summe nichtumlagefähige Nebenkosten</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Summe aller Nebenkosten</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalExpenses, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.totalExpenses, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Summe aller Nebenkosten pro Monat</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalExpensesMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.unitExpensesMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Rücklagenbildung</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalReserves, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border">{formatNumber(bud.totalArea, $selectedMoneyLocale)} {@html "m<sup>2</sup>"}</td>
                    <td class="particularUnits border">{formatNumber(bud.unitArea, $selectedMoneyLocale)} {@html "m<sup>2</sup>"}</td>
                    <td class="distributionType border">{distributionTypeMapper[0]}</td>
                    <td class="unitAmount border">{formatMoney(bud.unitReserves, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Rücklagenbildung pro Monat</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.totalReservesMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border">{formatNumber(bud.totalArea, $selectedMoneyLocale)} {@html "m<sup>2</sup>"}</td>
                    <td class="particularUnits border">{formatNumber(bud.unitArea, $selectedMoneyLocale)} {@html "m<sup>2</sup>"}</td>
                    <td class="distributionType border">{distributionTypeMapper[0]}</td>
                    <td class="unitAmount border">{formatMoney(bud.unitReservesMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Ihre Vorauszahlungen</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.grandTotal, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.unitTotal, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="budEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Ihre Vorauszahlungen pro Monat</td>
                    <td class="totalAmount border">{formatMoney(budgetCollection.grandTotalMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border"></td>
                    <td class="unitAmount border">{formatMoney(bud.unitTotalMonth, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                </tbody>
            </table>
        {/key}
    </div>
    {/if}
    </div>
{/if}