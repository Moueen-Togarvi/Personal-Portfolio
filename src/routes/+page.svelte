<script lang="ts">
    import EditorialTheme from "$lib/themes/editorial/EditorialTheme.svelte";

    let { data } = $props();
</script>

<EditorialTheme {data} />
