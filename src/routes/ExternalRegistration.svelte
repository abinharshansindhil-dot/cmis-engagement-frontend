<script>
  import { link } from 'svelte-spa-router';
  
  let email = '';
  let password = '';
  let confirmPassword = '';
  let firstName = '';
  let lastName = '';
  let isFormerStudent = false;
  let classYear = '';
  let error = '';
  let success = '';
  let loading = false;
  let assignedRole = '';

  async function handleRegister() {
    error = '';
    success = '';
    
    // Validation
    if (!email || !password || !firstName || !lastName) {
      error = 'Please fill in all required fields';
      return;
    }

    if (password !== confirmPassword) {
      error = 'Passwords do not match';
      return;
    }

    if (password.length < 8) {
      error = 'Password must be at least 8 characters';
      return;
    }

    if (isFormerStudent && !classYear) {
      error = 'Please enter your class year';
      return;
    }

    loading = true;
    
    try {
      // TODO: Replace with actual Cognito User Pool registration
      const response = await fetch('/api/external/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          firstName,
          lastName,
          isFormerStudent,
          classYear: isFormerStudent ? classYear : null
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed');
      }

      const data = await response.json();
      assignedRole = data.role;
      success = `Registration successful! You have been assigned the role: ${data.role}`;
      
      // Clear form
      email = '';
      password = '';
      confirmPassword = '';
      firstName = '';
      lastName = '';
      isFormerStudent = false;
      classYear = '';
      
    } catch (err) {
      error = err.message || 'Registration failed. Please try again.';
    } finally {
      loading = false;
    }
  }
</script>

<div class="container">
  <div class="card">
    <h1 class="text-center">External Registration</h1>
    <p class="text-center mt-1">Create your account</p>

    <form on:submit|preventDefault={handleRegister} class="mt-2">
      <div class="form-group">
        <label for="firstName">First Name *</label>
        <input
          id="firstName"
          type="text"
          bind:value={firstName}
          placeholder="John"
          required
        />
      </div>

      <div class="form-group">
        <label for="lastName">Last Name *</label>
        <input
          id="lastName"
          type="text"
          bind:value={lastName}
          placeholder="Doe"
          required
        />
      </div>

      <div class="form-group">
        <label for="email">Email *</label>
        <input
          id="email"
          type="email"
          bind:value={email}
          placeholder="your@email.com"
          required
        />
        <small style="color: var(--muted-text-color, #666); font-size: 0.875rem;">
          Your role will be determined by your email domain
        </small>
      </div>

      <div class="form-group">
        <label for="password">Password *</label>
        <input
          id="password"
          type="password"
          bind:value={password}
          placeholder="Minimum 8 characters"
          required
        />
      </div>

      <div class="form-group">
        <label for="confirmPassword">Confirm Password *</label>
        <input
          id="confirmPassword"
          type="password"
          bind:value={confirmPassword}
          placeholder="Re-enter your password"
          required
        />
      </div>

      <div class="form-group">
        <div class="checkbox-group">
          <input
            id="formerStudent"
            type="checkbox"
            bind:checked={isFormerStudent}
          />
          <label for="formerStudent" style="margin-bottom: 0;">I am a Former Student</label>
        </div>
      </div>

      {#if isFormerStudent}
        <div class="form-group">
          <label for="classYear">Class Year *</label>
          <input
            id="classYear"
            type="text"
            bind:value={classYear}
            placeholder="e.g., '26"
            pattern="'\d{2}"
            title="Enter class year in format '26"
            required
          />
          <small style="color: var(--muted-text-color, #666); font-size: 0.875rem;">
            Format: '26 for Class of 2026
          </small>
        </div>
      {/if}

      {#if error}
        <div class="error-message">{error}</div>
      {/if}

      {#if success}
        <div class="success-message">{success}</div>
      {/if}

      <button type="submit" class="btn btn-primary" disabled={loading} style="width: 100%; margin-top: 1rem;">
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>

    <div class="text-center mt-2">
      <p>Already have an account? <a href="/" use:link class="link">Login here</a></p>
      {#if success && isFormerStudent}
        <p class="mt-1">
          <a href="/handover" use:link class="link">Link your student history →</a>
        </p>
      {/if}
    </div>
  </div>
</div>

<style>
  small {
    display: block;
    margin-top: 0.25rem;
  }
</style>
