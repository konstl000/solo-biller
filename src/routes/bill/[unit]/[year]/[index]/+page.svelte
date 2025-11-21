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
    import billCollection from "$lib/bill.json";
    import info from "$lib/info.json";
    import type { BillCollection, PropertyInfo } from "$lib/types";
    let processed: BillCollection = billCollection as BillCollection;
    let propertyInfo: PropertyInfo = info as PropertyInfo;
    import Bill from "../../../../../Bill.svelte";
       
</script>

<Bill uid="bill" billCollection={processed} year={data.year} factor={-1} {propertyInfo} hideDetails = {false} laborCosts={false} forceSelectedUnit={data.unit} addressIndex={parseInt(data.index)}></Bill>