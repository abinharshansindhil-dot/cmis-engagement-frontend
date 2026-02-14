<script>
  import { link } from 'svelte-spa-router';
  
  let email = '';
  let password = '';
  let error = '';
  let loading = false;

  async function handleLogin() {
    error = '';
    
    if (!email || !password) {
      error = 'Please enter both email and password';
      return;
    }

    loading = true;
    
    try {
      // TODO: Replace with actual Cognito authentication
      const response = await fetch('/api/external/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      // Store token and redirect
      localStorage.setItem('authToken', data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      error = 'Invalid email or password';
    } finally {
      loading = false;
    }
  }
</script>

<div class="container">
  <div class="card">
    <h1 class="text-center">External Login</h1>
    <p class="text-center mt-1">Partners, Former Students, and Friends</p>

    <form on:submit|preventDefault={handleLogin} class="mt-2">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          type="email"
          bind:value={email}
          placeholder="your@email.com"
          required
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input
          id="password"
          type="password"
          bind:value={password}
          placeholder="Enter your password"
          required
        />
      </div>

      {#if error}
        <div class="error-message">{error}</div>
      {/if}

      <button type="submit" class="btn btn-primary" disabled={loading} style="width: 100%; margin-top: 1rem;">
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>

    <div class="text-center mt-2">
      <p>Don't have an account? <a href="/register" use:link class="link">Register here</a></p>
    </div>
  </div>
</div>
