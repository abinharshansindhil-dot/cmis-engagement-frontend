<script>
  import Router from 'svelte-spa-router';
  import { routes } from './routes.js';
</script>

<div class="app">
  <h1>CMIS Platform Loading...</h1>
  <Router {routes} />
</div>

<style>
  .app {
    min-height: 100vh;
    background-color: var(--background-color, #f5f5f5);
    padding: 2rem;
  }
  
  h1 {
    color: var(--primary-color);
  }
</style>
