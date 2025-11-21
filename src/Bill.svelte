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
    .billHeader {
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
    .billingYear {
        font-weight: 500;
        font-size: 1.2rem;
        text-align: center;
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
    import type { BillCollection, Bill, BillEntry, PropertyInfo, SimplifiedOwner } from "$lib/types";
    import { formatNumber } from "$lib/common";
    import { distributionTypeMapper } from "$lib/constants"; 
    import { formatMoney } from "$lib/common";
    import { selectedMoneyLocale } from "$lib/stores";
    import Explain from "./Explain.svelte";
    import { EUR } from "$lib/constants";
    import ExcelExport from "./ExcelExport.svelte";
    interface Props {
        billCollection?: BillCollection,
        year: string,
        uid: string,
        factor: number,
        propertyInfo?: PropertyInfo,
        hideDetails: boolean,
        laborCosts: boolean,
        forceSelectedUnit?: string,
        addressIndex: number,
    };
    let  {
        billCollection,
        year,
        uid,
        factor,
        propertyInfo,
        hideDetails,
        laborCosts,
        forceSelectedUnit,
        addressIndex,
    }: Props = $props();
    let renderApportionables = $state(0);
    let renderNonApportionables = $state(0);
    let renderSummary = $state(0);
    let renderTo = $state(0);
    let selectedAddress: string = $state("");
    let groupedOwners: {[key: string] : {[key: string] : string[]}} = $state({});
    function getUnits() : string [] {
        return billCollection?.bills.map((bill: Bill) => {
            return bill.unit;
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

    function getBill() : Bill | undefined {
        return billCollection?.bills.find((b: Bill) => {
            return b.unit == selectedUnit;
        });
    }
    let bill: Bill | undefined = $state(undefined);
    let apportionables: BillEntry[] = $state([]);
    let nonApportionables: BillEntry[] = $state([]);
    let apportionableLaborCosts: { [key: string]: BillEntry[] } = $state({});
    let nonApportionableLaborCosts: { [key: string]: BillEntry[] } = $state({});
    updateBill();
    function getNumberFromCat(e: BillEntry) : number {
        try {
        return parseInt(e.category.split("-")[1].split("_")[0]);
        } catch(e){
            return 100500;
        }
    }
    function updateBill(){
        bill = getBill();
        apportionables = [];
        nonApportionables = [];
        apportionableLaborCosts = {};
        nonApportionableLaborCosts = {};
        
        bill?.entries.forEach((e)=>{
            if(parseFloat(e.totalAmount)){
                e.addendum.forEach((a)=>{
                    a.entries.sort((a, b)=>{
                        return a.name > b.name ? 1 : 0;
                    });
                });
                if(e.apportionable) {
                    apportionables.push(e);
                    if(parseFloat(e.totalLaborCosts)){
                        let entry = apportionableLaborCosts[e.taxGroup ?? "unknown"] ?? [];
                        entry.push(e);
                        apportionableLaborCosts[e.taxGroup ?? "unknown"] = entry;
                    }
                } else {
                    nonApportionables.push(e);
                    if(parseFloat(e.totalLaborCosts)){
                        let entry = nonApportionableLaborCosts[e.taxGroup ?? "unknown"] ?? [];
                        entry.push(e);
                        nonApportionableLaborCosts[e.taxGroup ?? "unknown"] = entry;
                    }
                }
            }
        });
        apportionables.sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
        });
        nonApportionables.sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
        });
        for (let key in apportionableLaborCosts){
            apportionableLaborCosts[key].sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
            });
        }
        for (let key in nonApportionableLaborCosts){
            nonApportionableLaborCosts[key].sort((a, b) => {
            return getNumberFromCat(a) - getNumberFromCat(b);
            });
        }
        getGreetings();
        selectedAddress = Object.keys(groupedOwners)[addressIndex];
        renderTo++;
        renderApportionables++;
        renderNonApportionables++;
    }
    function getTotalUnits(entry: BillEntry) : string {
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
    function getParticularUnits(entry: BillEntry) : string {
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
        bill?.owners.forEach((o: SimplifiedOwner) => {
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
    const estimateExplanation = "Bei der Schätzung werden die Verteilungen aus den Vorjahren benutzt, um die Werte für das angefragte Jahr zu berechnen."
</script>

{#if billCollection}
    <div class="noprint">
    <div class="unitSelector">
        <label for="{uid}unitSelector">Wohneinheit</label>
        <select id="{uid}unitSelector" bind:value={selectedUnit} onchange={updateBill}>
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
    <div id="bill" class="bill">
    {#if propertyInfo}
        <table class="billHeader">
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
    {#if bill}
        {#if !laborCosts}
            <h1>{billCollection.tentative ? "Vorläufige " : ""}Heiz- und Betriebskostenabrechnung {year}</h1>
            <div class="unit">Wohnungsnummer {bill?.unit}</div>
            <div class="samePage">
            <h2>Umlagefähige Betriebskosten</h2>
            <ExcelExport sourceTable="apportionableTable" />
            <table class="wideTable border" id="apportionableTable">
            <thead class="billEntry">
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
                    <tr class="billEntry{entry.addendum.length > 0 ? " sum": ""}">
                        <td class="pos border">{i+1}</td>
                        <td class="name border">{@html entry.name}{#if entry.estimationBasedOn}
                            &nbsp;(Schätzung <Explain additionalClassOuter="noprint" explanation={"Schätzung basierend auf den Daten aus dem Wirtschaftsjahr " + entry.estimationBasedOn + ". " + estimateExplanation}/>)
                            {/if}
                        </td>
                        <td class="totalAmount border">{formatMoney(entry.totalAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                        <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                        <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                        <td class="unitAmount border">{formatMoney(entry.unitAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    {#if entry.addendum.length > 0}
                        <tr class="billEntry">
                            <td class="pos border"></td>
                            <td class="name border"><strong>Aufschlüsselung der {@html entry.name}</strong></td>
                            <td class="totalAmount border"></td>
                            <td class="totalUnits border"></td>
                            <td class="particularUnits border"></td>
                            <td class="distributionType border"></td>
                            <td class="unitAmount border"></td>
                        </tr>
                    {/if}
                    {#each entry.addendum as a}
                        {#if !hideDetails}
                            {#each a.entries as e}
                                <tr class="billEntry">
                                    <td class="pos border"></td>
                                    <td class="name border">{@html e.name}</td>
                                    <td class="totalAmount border">{formatMoney(e.value, $selectedMoneyLocale, factor)} {@html EUR}</td>
                                    <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                                    <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                                    <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                                    <td class="unitAmount border">{a.singleText}</td>
                                </tr>
                            {/each}
                        {/if}
                        <tr class="billEntry sum">
                            <td class="pos border"></td>
                            <td class="name border">{@html a.text} insgesamt</td>
                            <td class="totalAmount border">{formatMoney(a.total, $selectedMoneyLocale, factor)} {@html EUR}</td>
                            <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                            <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                            <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                            <td class="unitAmount border">{a.singleText}</td>
                        </tr>
                    {/each}
                {/each}
                {#if parseFloat(bill.totalApportionableNonRelevant)}
                    <tr class="billEntry">
                        <td class="pos border">{apportionables.length + 1}</td>
                        <td class="name border">Umlagefähige Betriebskosten anderer Eigentümer</td>
                        <td class="totalAmount border">{formatMoney(bill.totalApportionableNonRelevant, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border">Einzel</td>
                        <td class="unitAmount border">0.00 {@html EUR}</td>
                    </tr>
                {/if}
                <tr class="billEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Summe umlagefähige Betriebskosten</td>
                    <td class="totalAmount border">{formatMoney(billCollection.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border">Gemischt</td>
                    <td class="unitAmount border">{formatMoney(bill.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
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
                    <tr class="billEntry">
                        <td class="pos border">{i + apportionables.length + 1}</td>
                        <td class="name border">{@html entry.name}{#if entry.estimationBasedOn}
                            &nbsp;(Schätzung <Explain additionalClassOuter="noprint" explanation={"Schätzung basierend auf den Daten aus dem Wirtschaftsjahr " + entry.estimationBasedOn + ". " + estimateExplanation}/>)
                            {/if}
                        </td>
                        <td class="totalAmount border">{formatMoney(entry.totalAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border">{@html getTotalUnits(entry)}</td>
                        <td class="particularUnits border">{@html getParticularUnits(entry)}</td>
                        <td class="distributionType border">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                        <td class="unitAmount border">{formatMoney(entry.unitAmount, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                {/each}
                {#if parseFloat(bill.totalNonApportionableNonRelevant)}
                    <tr class="billEntry">
                        <td class="pos border">{apportionables.length + nonApportionables.length + 1}</td>
                        <td class="name border">Nichtumlagefähige Nebenkosten anderer Eigentümer</td>
                        <td class="totalAmount border">{formatMoney(bill.totalNonApportionableNonRelevant, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border">Einzel</td>
                        <td class="unitAmount border">0.00 {@html EUR}</td>
                    </tr>
                {/if}
                <tr class="billEntry sum">
                    <td class="pos border"></td>
                    <td class="name border">Summe nichtumlagefähige Nebenkosten</td>
                    <td class="totalAmount border">{formatMoney(billCollection.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits border"></td>
                    <td class="particularUnits border"></td>
                    <td class="distributionType border">Gemischt</td>
                    <td class="unitAmount border">{formatMoney(bill.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
            {/key}
            </tbody>
            </table>
            </div>
            <div class="samePage">
            <h2>Gesamtübersicht</h2>
            {#key renderSummary}
                <ExcelExport sourceTable="billSummary" />
                <table class="wideTable" id="billSummary">
                    <tbody>
                    <tr class="billEntry">
                        <td class="pos border"></td>
                        <td class="name border">Summe umlagefähige Nebenkosten</td>
                        <td class="totalAmount border">{formatMoney(billCollection.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border"></td>
                        <td class="unitAmount border">{formatMoney(bill.totalApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    <tr class="billEntry">
                        <td class="pos border"></td>
                        <td class="name border">Summe nichtumlagefähige Nebenkosten</td>
                        <td class="totalAmount border">{formatMoney(billCollection.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border"></td>
                        <td class="unitAmount border">{formatMoney(bill.totalNonApportionable, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    <tr class="billEntry sum">
                        <td class="pos border"></td>
                        <td class="name border">Summe alle Nebenkosten</td>
                        <td class="totalAmount border">{formatMoney(billCollection.totalExpenses, $selectedMoneyLocale, factor)} {@html EUR}</td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border"></td>
                        <td class="unitAmount border">{formatMoney(bill.totalExpenses, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    <tr class="billEntry sum">
                        <td class="pos border"></td>
                        <td class="name border">Ihre Vorauszahlungen</td>
                        <td class="totalAmount border"></td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border"></td>
                        <td class="unitAmount border">{formatMoney(bill.commonCharges, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    <tr class="billEntry sum">
                        <td class="pos border"></td>
                        <td class="name border">{parseFloat(bill.balance) >= 0 ? "Gutschrift" : "Nachzahlung"}</td>
                        <td class="totalAmount border"></td>
                        <td class="totalUnits border"></td>
                        <td class="particularUnits border"></td>
                        <td class="distributionType border"></td>
                        <td class="unitAmount border">{formatMoney(bill.balance, $selectedMoneyLocale, factor)} {@html EUR}</td>
                    </tr>
                    </tbody>
                </table>
            {/key}
             </div>
        {/if}
        {#if laborCosts}
            <h1>Enthaltene Lohnkosten nach §35a EStG</h1>
            <div class="billingYear">
                für das Wirtschaftsjahr {year}
            </div>
            <div class="unit">Wohnungsnummer {bill?.unit}</div>
            <div class="samePage">
            <h2>Umlagefähige Lohnkosten</h2>
            {#key renderApportionables}
            <ExcelExport sourceTable="apportionableLaborCosts" />
            <table class="wideTable" id="apportionableLaborCosts">
            <thead class="billEntry">
                <tr>
                <th class="name noborder">Bezeichnung</th>
                <th class="totalAmount noborder">Gesamtsumme</th>
                <th class="totalUnits noborder">Anteil Gesamt</th>
                <th class="particularUnits noborder">Ihr Anteil</th>
                <th class="distributionType noborder">Abrechnungsart</th>
                <th class="unitAmount noborder">Ihr Kostenanteil</th>
                </tr>
            </thead>
            <tbody>
            {#each Object.entries(apportionableLaborCosts) as [key, entries]}
            <tr class="billEntry sum">
                <td class="name noborder">{key}</td>
                <td class="totalAmount noborder"></td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder"></td>
            </tr> 
            {#each entries as entry}           
            <tr class="billEntry">
                <td class="name noborder">{@html entry.name}</td>
                <td class="totalAmount noborder">{formatMoney(entry.totalLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder">{@html getTotalUnits(entry)}</td>
                <td class="particularUnits noborder">{@html getParticularUnits(entry)}</td>
                <td class="distributionType noborder">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                <td class="unitAmount noborder">{formatMoney(entry.unitLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
            {/each}
             <tr class="billEntry sum">
                <td class="name noborder">Summe {key}</td>
                <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.apportionableLaborCostsByGroups[key]) - parseFloat(bill.apportionableLaborCostsByGroupsNonRelevant[key] ?? "0") ).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder">{formatMoney(bill.apportionableLaborCostsByGroups[key], $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr> 
            {/each}
            <tr class="billEntry sum">
                <td class="name noborder">Summe umlagefähige Lohnkosten</td>
                <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.totalApportionableLaborCosts) - parseFloat(bill.totalApportionableLaborCostsNonRelevant)).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder">{formatMoney(bill.totalApportionableLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
            </tbody>
            </table>
            {/key}
            </div>
            <div class="samePage">
            <h2>Nichtumlagefähige Lohnkosten</h2>
            <ExcelExport sourceTable="nonApportionableLaborCosts" />
            <table class="wideTable" id="nonApportionableLaborCosts">
            <tbody>
            {#key renderNonApportionables}
            {#each Object.entries(nonApportionableLaborCosts) as [key, entries]}
            <tr class="billEntry sum">
                <td class="name noborder">{key}</td>
                <td class="totalAmount noborder"></td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder"></td>
            </tr> 
            {#each entries as entry}           
            <tr class="billEntry">
                <td class="name noborder">{@html entry.name}</td>
                <td class="totalAmount noborder">{formatMoney(entry.totalLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder">{@html getTotalUnits(entry)}</td>
                <td class="particularUnits noborder">{@html getParticularUnits(entry)}</td>
                <td class="distributionType noborder">{entry.distributionType == 2 ? entry.particularUnits :distributionTypeMapper[entry.distributionType]}</td>
                <td class="unitAmount noborder">{formatMoney(entry.unitLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
            {/each}
             <tr class="billEntry sum">
                <td class="name noborder">Summe {key}</td>
                 <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.nonApportionableLaborCostsByGroups[key]) - parseFloat(bill.nonApportionableLaborCostsByGroupsNonRelevant[key] ?? "0") ).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder">{formatMoney(bill.nonApportionableLaborCostsByGroups[key], $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr> 
            {/each}
            <tr class="billEntry sum">
                <td class="name noborder">Summe nichtumlagefähige Lohnkosten</td>
                <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.totalNonApportionableLaborCosts) - parseFloat(bill.totalNonApportionableLaborCostsNonRelevant)).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                <td class="totalUnits noborder"></td>
                <td class="particularUnits noborder"></td>
                <td class="distributionType noborder"></td>
                <td class="unitAmount noborder">{formatMoney(bill.totalNonApportionableLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
            </tr>
            {/key}
            </tbody>
            </table>
            </div>
            <div class="samePage">
            <h2>Gesamtübersicht</h2>
            {#key renderSummary}
            <ExcelExport sourceTable="summaryLaborCosts" />
            <table class="wideTable" id="summaryLaborCosts">
                <tbody>
                <tr class="billEntry">
                    <td class="name noborder">Summe umlagefähige Lohnkosten</td>
                    <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.totalApportionableLaborCosts) - parseFloat(bill.totalApportionableLaborCostsNonRelevant)).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits noborder"></td>
                    <td class="particularUnits noborder"></td>
                    <td class="distributionType noborder"></td>
                    <td class="unitAmount noborder">{formatMoney(bill.totalApportionableLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="billEntry">
                    <td class="name noborder">Summe nichtumlagefähige Lohnkosten</td>
                    <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.totalNonApportionableLaborCosts) - parseFloat(bill.totalNonApportionableLaborCostsNonRelevant)).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits noborder"></td>
                    <td class="particularUnits noborder"></td>
                    <td class="distributionType noborder"></td>
                    <td class="unitAmount noborder">{formatMoney(bill.totalNonApportionableLaborCosts,  $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                <tr class="billEntry sum">
                    <td class="name noborder">Summe alle Lohnkosten</td>
                    <td class="totalAmount noborder">{formatMoney((parseFloat(billCollection.totalLaborCosts) - parseFloat(bill.totalLaborCostsNonRelevant)).toString(), $selectedMoneyLocale, factor)} {@html EUR}</td>
                    <td class="totalUnits noborder"></td>
                    <td class="particularUnits noborder"></td>
                    <td class="distributionType noborder"></td>
                    <td class="unitAmount noborder">{formatMoney(bill.totalLaborCosts, $selectedMoneyLocale, factor)} {@html EUR}</td>
                </tr>
                </tbody>
            </table>
            {/key}
            </div>
            <div class="liabilityWaiver">
            <strong>Haftungsausschluss:</strong>
            Der Verwalter haftet nicht für etwaige Steuerbegünstigungen der Anspruchsberechtigten, die sich aus den jeweiligen in der Abrechnung ausgewiesenen steuerbegünstigten Arbeitskosten zu den einzelnen Kostenarten ergeben.
            </div>
        {/if}
    {/if}
    </div>
{/if}