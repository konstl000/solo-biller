<script lang="ts">
    interface Params {
        unit: string;
        year: string;
        index: string;
    }
    interface Props {
        data: Params;
    }
    let {
        data
    }: Props = $props();  
    import budgetCollection from "$lib/budgets.json";
    import info from "$lib/info.json";
    import type { BudgetCollection, PropertyInfo } from "$lib/types";
    let processed: BudgetCollection = budgetCollection as BudgetCollection;
    let propertyInfo: PropertyInfo = info as PropertyInfo;
    import BudgetElement from "../../../../../BudgetElement.svelte";
       
</script>

<BudgetElement uid="bud" budgetCollection={processed} year={data.year} factor={-1} {propertyInfo} forceSelectedUnit={data.unit} addressIndex={parseInt(data.index)} />