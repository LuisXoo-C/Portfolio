<script>
    import { onMount } from 'svelte';

    const NAMESPACE = 'luisangelcardona.dev';
    const KEY = 'portfolio-clicks';
    const BASE_URL = 'https://abacus.jasoncameron.dev';

    let visits = 0;
    let loading = true;
    let error = false;

    onMount(async () => {
        try {
            const response = await fetch(`${BASE_URL}/hit/${NAMESPACE}/${KEY}`);
            if (!response.ok) throw new Error('Error de red');
            const data = await response.json();
            visits = data.value;
        } catch (e) {
            console.error("Error al cargar contador de visitas:", e);
            error = true;
        } finally {
            loading = false;
        }
    });
</script>

<div class="profile-visits-overlay group/badge flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 backdrop-blur-md shadow-xl transition-all duration-300 hover:scale-[1.02] select-none">
    <!-- Indicador de pulso / icono de ojo -->
    <span class="relative flex items-center justify-center text-[var(--cp-primary-light)]">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
            <circle cx="12" cy="12" r="3"/>
        </svg>
    </span>

    <div class="flex items-center gap-1.5 font-mono">
        <span class="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold">
            Visitas:
        </span>

        {#if loading}
            <span class="inline-block h-3.5 w-8 bg-neutral-700/60 animate-pulse rounded"></span>
        {:else if error}
            <span class="text-[11px] text-red-400 font-medium">--</span>
        {:else}
            <span class="text-xs text-white font-bold tracking-tight">
                {visits.toLocaleString()}
            </span>
        {/if}
    </div>
</div>

<style>
    .profile-visits-overlay {
        box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.5), 0 0 12px var(--cp-glow);
    }
</style>
