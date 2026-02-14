<script>
  let count = 0;
</script>

<div class="app">
  <h1>CMIS Engagement Platform</h1>
  <p>If you can see this, the app is working!</p>
  <button on:click={() => count++}>
    Clicked {count} times
  </button>
</div>

<style>
  .app {
    min-height: 100vh;
    background-color: #f5f5f5;
    padding: 2rem;
    font-family: sans-serif;
  }
  
  h1 {
    color: #500000;
  }
  
  button {
    padding: 0.75rem 1.5rem;
    background: #500000;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
  }
</style>
