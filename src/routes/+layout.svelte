<script lang="ts">
    import '../routes/layout.css';
    import Navbar from '$lib/components/Navbar.svelte';
    import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
    <title>Ananda Wijaya</title>
    <link href="https://fonts.googleapis.com/css2?family=Spline+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>

    <style>
        /* Global styles if needed, otherwise rely on Tailwind */
        ::selection {
            background: #F9F506; /* Match the corporate yellow */
            color: black;
        }
    </style>
</svelte:head>

<div class="layout-container flex h-full grow flex-col">
    <div class="w-full flex justify-center">
        <div class="w-full max-w-300 flex flex-col border-x border-neutral-200 bg-white min-h-screen shadow-sm">
            
            <Navbar />

            <main class="flex flex-col grow">
                <slot />
            </main>
            
            <Footer />

        </div>
    </div>
</div>