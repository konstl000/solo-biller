<style>
    .explainContainer{
        display: inline-block;
        position: relative;
    }
    .explain{
        vertical-align: middle;
    }
    .wid {
        position: absolute;
        background-color: #9090ff;
        z-index: 100;
        white-space: nowrap;
        padding-top: 3px;
    }
</style>
<script lang="ts">
    import help from "$lib/images/help.svg";
    import { getInfoModal } from "$lib/common";
    interface Props {
        explanation?: string;
        uid?: string;
        targetDiv?: string;
        hoverText?: string;
        additionalClassOuter?: string;
    }

    let {
        explanation = "",
        uid = "",
        targetDiv = "resultModal",
        hoverText = "Was ist das?",
        additionalClassOuter = ""
    }: Props = $props();
    function explain(){
        let target = document.getElementById(targetDiv);
        if(target){
            getInfoModal(target as HTMLDivElement, explanation, 600000);
        }
    }
    function makeVisible(){
        document.getElementById(`explain${uid}`)?.classList.remove("hidden");
    }
    function makeInvisible(){
        document.getElementById(`explain${uid}`)?.classList.add("hidden");
    }
</script>
<div class="explainContainer{additionalClassOuter ? " " + additionalClassOuter : ""}">
<button onclick={()=>{explain()}} 
    class="noButton explain" 
    onfocus={makeInvisible} 
    onmouseover={makeVisible} 
    onmouseleave={makeInvisible}>
    <img src={help} alt="HelpIcon" class="helpIcon">
</button>
<span id="explain{uid}" class="hidden wid">{hoverText}</span>
</div>